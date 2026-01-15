-dontusemixedcaseclassnames
-dontskipnonpubliclibraryclasses
-verbose
-optimizations !code/simplification/arithmetic,!field/*,!class/merging/*
-overloadaggressively
-repackageclasses ''
-allowaccessmodification

# Removing Timber calls
-assumenosideeffects class timber.log.Timber {
  public static *** d(...);
  public static *** i(...);
  public static *** v(...);
  public static *** w(...);
  public static *** e(...);
  public static *** log(...);
}
-assumenosideeffects class timber.log.Timber$Tree {
  public void d(...);
  public void i(...);
  public void v(...);
  public void w(...);
  public void e(...);
  public void log(...);
}
# Removing android log calls
-assumenosideeffects class android.util.Log {
  public static int v(...);
  public static int d(...);
  public static int i(...);
  public static int w(...);
  public static int e(...);
  public static int wtf(...);
}