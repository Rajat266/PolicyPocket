import { Alert, PermissionsAndroid, Platform } from 'react-native';

const PROMPTS = {
  photo: {
    title: 'Allow photos',
    message:
      'PolicyPocket needs photo access so you can attach pictures to a claim.',
    denied: 'Allow photo access to attach an image.',
  },
  file: {
    title: 'Allow files',
    message:
      'PolicyPocket needs file access so you can attach a document to a claim.',
    denied: 'Allow file access to attach a document.',
  },
};

function androidPermission() {
  if (Platform.Version >= 33) {
    return PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES;
  }
  return PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;
}

export async function requestFileAccess(kind) {
  if (Platform.OS !== 'android') {
    return true;
  }

  const prompt = PROMPTS[kind] || PROMPTS.file;
  const permission = androidPermission();
  const alreadyGranted = await PermissionsAndroid.check(permission);
  if (alreadyGranted) {
    return true;
  }

  const result = await PermissionsAndroid.request(permission, {
    title: prompt.title,
    message: prompt.message,
    buttonPositive: 'Allow',
    buttonNegative: 'Not now',
  });
  if (result === PermissionsAndroid.RESULTS.GRANTED) {
    return true;
  }

  Alert.alert('Permission needed', prompt.denied);
  return false;
}
