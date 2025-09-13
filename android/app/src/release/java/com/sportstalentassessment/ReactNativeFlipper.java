package com.sportstalentassessment;

import android.content.Context;
import com.facebook.react.ReactInstanceManager;

/**
 * Class responsible for initializing Flipper inside your React Native application. This is the
 * release flavor of {@link MainApplication}. You can add your own plugins and customize the
 * Flipper configuration.
 */
public class ReactNativeFlipper {
  public static void initializeFlipper(Context context, ReactInstanceManager reactInstanceManager) {
    // Do nothing as we don't want to initialize Flipper on Release.
  }
}
