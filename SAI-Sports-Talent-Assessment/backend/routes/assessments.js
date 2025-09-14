const express = require('express');
const router = express.Router();
const { adminDb } = require('../config/firebase');
const {
  createAssessment,
  getAssessments,
  updateAssessment,
  createTestResult
} = require('../services/firestoreService');

// Firestore collections - initialize them as functions to avoid import issues
const getAssessmentsCollection = () => adminDb.collection('assessments');
const getAthletesCollection = () => adminDb.collection('athletes');

// Mock AI processing function
const mockAIProcessing = (assessmentType) => {
  return new Promise((resolve) => {
    // Simulate processing delay (2-3 seconds)
    const delay = Math.random() * 1000 + 2000; // 2-3 seconds
    
    setTimeout(() => {
      // Generate mock AI analysis based on assessment type
      const mockData = {
        aiRepCount: Math.floor(Math.random() * 50) + 20, // 20-70 reps
        aiTechniqueScore: Math.random() * 0.4 + 0.6, // 0.6-1.0 score
        aiNotes: `Good form observed for ${assessmentType}. Consistent technique throughout the exercise.`,
        processingTime: delay / 1000
      };
      
      resolve(mockData);
    }, delay);
  });
};

// POST /api/assessments/submit - Submit an assessment
router.post('/submit', async (req, res) => {
  try {
    const { athleteId, assessmentType, videoUrl, metadata } = req.body;
    const assessmentsCollection = getAssessmentsCollection();
    const athletesCollection = getAthletesCollection();

    // Validation
    if (!athleteId || !assessmentType || !videoUrl) {
      return res.status(400).json({
        success: false,
        message: 'athleteId, assessmentType, and videoUrl are required'
      });
    }

    // Verify athlete exists
    const athleteDoc = await athletesCollection.doc(athleteId).get();
    if (!athleteDoc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Athlete not found'
      });
    }

    // Create assessment document
    const assessmentData = {
      athleteId,
      assessmentType,
      videoUrl,
      submissionDate: new Date().toISOString(),
      status: 'Processing',
      aiAnalysis: {
        aiRepCount: 0,
        aiTechniqueScore: 0,
        aiNotes: '',
        processingTime: 0
      },
      evaluation: {
        score: null,
        evaluatorNotes: '',
        evaluatedBy: '',
        evaluationDate: null
      },
      metadata: metadata || {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const docRef = await assessmentsCollection.add(assessmentData);
    const assessment = { id: docRef.id, ...assessmentData };

    // Start mock AI processing (asynchronous)
    mockAIProcessing(assessmentType)
      .then(async (aiAnalysis) => {
        // Update assessment with AI results
        await assessmentsCollection.doc(docRef.id).update({
          aiAnalysis,
          status: 'Pending', // Ready for human evaluation
          updatedAt: new Date().toISOString()
        });
        console.log(`AI processing completed for assessment ${docRef.id}`);
      })
      .catch(error => {
        console.error('AI processing error:', error);
      });

    res.status(201).json({
      success: true,
      message: 'Assessment submitted successfully. AI processing started.',
      data: assessment
    });

  } catch (error) {
    console.error('Assessment submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during assessment submission',
      error: error.message
    });
  }
});

// GET /api/assessments - Fetch all assessments for dashboard
router.get('/', async (req, res) => {
  try {
    const { status, assessmentType, page = 1, limit = 20 } = req.query;
    
    // Build filters
    const filters = {};
    if (status) filters.status = status;
    if (assessmentType) filters.assessmentType = assessmentType;

    // Get assessments using Firestore service
    const assessments = await getAssessments(filters);

    // Apply pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit);
    const endIndex = startIndex + parseInt(limit);
    const paginatedAssessments = assessments.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: paginatedAssessments,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(assessments.length / parseInt(limit)),
        count: paginatedAssessments.length,
        totalRecords: assessments.length
      }
    });

  } catch (error) {
    console.error('Fetch assessments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching assessments',
      error: error.message
    });
  }
});

// PUT /api/assessments/:id/evaluate - Evaluate an assessment
router.put('/:id/evaluate', async (req, res) => {
  try {
    const { score, evaluatorNotes, evaluatedBy } = req.body;
    const assessmentId = req.params.id;
    const assessmentsCollection = getAssessmentsCollection();
    const athletesCollection = getAthletesCollection();

    // Validation
    if (score === undefined || score < 0 || score > 100) {
      return res.status(400).json({
        success: false,
        message: 'Score must be between 0 and 100'
      });
    }

    // Find assessment
    const assessmentDoc = await assessmentsCollection.doc(assessmentId).get();
    if (!assessmentDoc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }

    const assessmentData = assessmentDoc.data();

    // Update assessment with evaluation
    const evaluationData = {
      score: parseInt(score),
      evaluatorNotes: evaluatorNotes || '',
      evaluatedBy: evaluatedBy || 'SAI Official',
      evaluationDate: new Date().toISOString()
    };

    await assessmentsCollection.doc(assessmentId).update({
      evaluation: evaluationData,
      status: 'Evaluated',
      updatedAt: new Date().toISOString()
    });

    // Update athlete's best scores
    if (assessmentData.athleteId) {
      const athleteDoc = await athletesCollection.doc(assessmentData.athleteId).get();
      if (athleteDoc.exists) {
        const athleteData = athleteDoc.data();
        const assessmentType = assessmentData.assessmentType;
        
        if (score > (athleteData.bestScores[assessmentType] || 0)) {
          const updatedBestScores = {
            ...athleteData.bestScores,
            [assessmentType]: parseInt(score)
          };
          
          // Recalculate average score
          const scores = Object.values(updatedBestScores).filter(s => s > 0);
          const averageScore = scores.length > 0 ? scores.reduce((a, b) => a + b) / scores.length : 0;
          
          await athletesCollection.doc(assessmentData.athleteId).update({
            bestScores: updatedBestScores,
            averageScore,
            updatedAt: new Date().toISOString()
          });
        }
      }
    }

    // Get updated assessment
    const updatedDoc = await assessmentsCollection.doc(assessmentId).get();
    const updatedAssessment = { id: updatedDoc.id, ...updatedDoc.data() };

    res.json({
      success: true,
      message: 'Assessment evaluated successfully',
      data: updatedAssessment
    });

  } catch (error) {
    console.error('Evaluation error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during evaluation',
      error: error.message
    });
  }
});

// GET /api/assessments/:id - Get specific assessment details
router.get('/:id', async (req, res) => {
  try {
    const assessmentsCollection = getAssessmentsCollection();
    const athletesCollection = getAthletesCollection();
    const doc = await assessmentsCollection.doc(req.params.id).get();
    
    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Assessment not found'
      });
    }

    const assessmentData = { id: doc.id, ...doc.data() };
    
    // Get athlete data
    if (assessmentData.athleteId) {
      const athleteDoc = await athletesCollection.doc(assessmentData.athleteId).get();
      if (athleteDoc.exists) {
        assessmentData.athleteId = {
          id: athleteDoc.id,
          ...athleteDoc.data()
        };
      }
    }

    res.json({
      success: true,
      data: assessmentData
    });

  } catch (error) {
    console.error('Fetch assessment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching assessment',
      error: error.message
    });
  }
});

module.exports = router;