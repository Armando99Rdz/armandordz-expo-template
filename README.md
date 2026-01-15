# Expo app 👋
From [ArmandoRdz.Xyz](https://github.com/Armando99Rdz/armandordz-expo-template) template

## setup project

### Install dependencies

```bash
npm install
```

Start the app

```bash
# start expo server:
npx expo start
# running on specific platform:
npx expo run:android
npx expo run:ios
```

### release project
```bash
# re-generar codigo nativo (ios/, android/)
npx expo prebuild --clean
# especifiando plataforma:
npx expo prebuild --clean -p [android|ios]

# ANDROID
# generate apk;
npm run release:apk # or
cd android && ./gradlew assembleRelease
# generat aab:
npm run release:aab # or
cd android && ./gradlew bundleRelease
```

**Signing**
```bash
keytool -genkeypair -v -keystore release.jks -storepass storePass -keypass keyPass -keyalg RSA -keysize 2048 -validity 10000 -alias keyAlias -dname "CN=ArmandoRdz, OU=IT, O=ArmandoRdz.Xyz, L=San Pedro Garza García, S=Nuevo León, C=MX"
```


## troubleshooting

```bash
# reinstall npm dependencies
rm -rf node_modules/
npm i

# re-generar codigo nativo (ios/, android/)
npx expo prebuild --clean # then run the app

```

## template
```bash
# create expo app using my template:
npx create-expo-app@latest myApp \
  --template github:Armando99Rdz/armandordz-expo-template
```
