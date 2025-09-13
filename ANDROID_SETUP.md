# 🤖 Android Setup Guide

## ✅ **Android Configuration Fixed!**

I've fixed the Android build configuration. Now you need to set up an Android emulator or connect a physical device.

## 📱 **Option 1: Use Android Emulator (Recommended)**

### **Step 1: Open Android Studio**
1. Launch Android Studio
2. Go to **Tools** → **AVD Manager** (Android Virtual Device Manager)

### **Step 2: Create a Virtual Device**
1. Click **"Create Virtual Device"**
2. Choose a device (e.g., **Pixel 4** or **Pixel 6**)
3. Click **"Next"**
4. Choose a system image (e.g., **API 33** or **API 34**)
5. Click **"Download"** if the image isn't installed
6. Click **"Next"** → **"Finish"**

### **Step 3: Start the Emulator**
1. In AVD Manager, click the **▶️ Play button** next to your virtual device
2. Wait for the emulator to boot up (this may take a few minutes)

### **Step 4: Run the App**
```bash
npx react-native run-android
```

## 📱 **Option 2: Use Physical Device**

### **Step 1: Enable Developer Options**
1. Go to **Settings** → **About Phone**
2. Tap **"Build Number"** 7 times
3. Go back to **Settings** → **Developer Options**
4. Enable **"USB Debugging"**

### **Step 2: Connect Device**
1. Connect your Android device via USB
2. Allow USB debugging when prompted
3. Run: `adb devices` to verify connection

### **Step 3: Run the App**
```bash
npx react-native run-android
```

## 🔧 **Troubleshooting**

### **If you get "No emulators found":**
1. Make sure Android Studio is installed
2. Create a virtual device in AVD Manager
3. Start the emulator before running the app

### **If you get "Gradle build failed":**
1. Make sure you have Java 11 or higher installed
2. Set JAVA_HOME environment variable
3. Try: `cd android && ./gradlew clean`

### **If you get "SDK not found":**
1. Open Android Studio
2. Go to **File** → **Settings** → **Appearance & Behavior** → **System Settings** → **Android SDK**
3. Note the SDK location
4. Set ANDROID_HOME environment variable to that path

## 🚀 **Quick Commands**

```bash
# Check if emulator is running
adb devices

# Start Metro bundler
npx react-native start

# Run on Android
npx react-native run-android

# Clean and rebuild
cd android && ./gradlew clean && cd .. && npx react-native run-android
```

## 📋 **Environment Variables (if needed)**

Add these to your system environment variables:

```
ANDROID_HOME=C:\Users\[YourUsername]\AppData\Local\Android\Sdk
JAVA_HOME=C:\Program Files\Java\jdk-11.0.x
```

## ✅ **Verification**

Once everything is set up, you should see:
1. Metro bundler running on port 8081
2. Android emulator or device connected
3. App building and installing successfully
4. App launching on your device/emulator

---

**🎉 Once the emulator is running, your app should work perfectly!**
