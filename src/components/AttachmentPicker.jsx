import React from 'react';
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import {
  errorCodes,
  isErrorWithCode,
  pick,
  types,
} from '@react-native-documents/picker';
import { colors } from '../theme/colors';
import { requestFileAccess } from '../utils/permissions';
import Icon from './Icon';

const MAX_FILES = 3;

function toAttachment(file, index, kind) {
  const mime = file.type || file.mime || 'application/octet-stream';
  return {
    id: `${Date.now()}-${index}`,
    name:
      file.fileName || file.name || (kind === 'image' ? 'Photo' : 'Document'),
    uri: file.uri,
    mime,
    kind: mime.startsWith('image/') ? 'image' : kind,
  };
}

export default function AttachmentPicker({ documents, onChange }) {
  const remaining = MAX_FILES - documents.length;

  const addFiles = next => {
    onChange([...documents, ...next].slice(0, MAX_FILES));
  };

  const addPhoto = async () => {
    if (remaining <= 0) {
      return;
    }
    const allowed = await requestFileAccess('photo');
    if (!allowed) {
      return;
    }
    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: remaining,
      quality: 0.8,
    });
    if (result.didCancel) {
      return;
    }
    if (result.errorCode === 'permission') {
      Alert.alert(
        'Permission needed',
        'Allow photo access to attach an image.',
      );
      return;
    }
    const assets = result.assets || [];
    addFiles(assets.map((asset, index) => toAttachment(asset, index, 'image')));
  };

  const addDocument = async () => {
    if (remaining <= 0) {
      return;
    }
    const allowed = await requestFileAccess('file');
    if (!allowed) {
      return;
    }
    try {
      const picked = await pick({
        allowMultiSelection: remaining > 1,
        type: [types.pdf, types.doc, types.docx],
      });
      const documentsOnly = picked.filter(file => {
        const mime = file.type || '';
        return !mime.startsWith('image/') && !mime.startsWith('video/');
      });
      if (documentsOnly.length === 0) {
        Alert.alert(
          'Documents only',
          'Choose a PDF or Word file. Photos stay under Add photo.',
        );
        return;
      }
      addFiles(
        documentsOnly
          .slice(0, remaining)
          .map((file, index) => toAttachment(file, index, 'file')),
      );
    } catch (error) {
      if (
        isErrorWithCode(error) &&
        error.code === errorCodes.OPERATION_CANCELED
      ) {
        return;
      }
      Alert.alert('Could not attach the file', 'Please try again.');
    }
  };

  const remove = id => {
    onChange(documents.filter(document => document.id !== id));
  };

  return (
    <View>
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.action, remaining <= 0 && styles.actionOff]}
          onPress={addPhoto}
          disabled={remaining <= 0}
        >
          <Icon name="image" size={20} color={colors.greenDark} />
          <Text style={styles.actionText}>Add photo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.action,
            styles.fileAction,
            remaining <= 0 && styles.actionOff,
          ]}
          onPress={addDocument}
          disabled={remaining <= 0}
        >
          <Icon name="file" size={20} color={colors.orange} />
          <Text style={[styles.actionText, styles.fileText]}>Add document</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.hint}>
        {documents.length} of {MAX_FILES} attached. Add between 1 and 3.
      </Text>
      <View style={styles.list}>
        {documents.map(document => (
          <View key={document.id} style={styles.item}>
            {document.kind === 'image' && document.uri ? (
              <Image source={{ uri: document.uri }} style={styles.preview} />
            ) : (
              <View style={styles.fileIcon}>
                <Icon name="file" size={18} color={colors.header} />
              </View>
            )}
            <Text style={styles.name} numberOfLines={1}>
              {document.name}
            </Text>
            <TouchableOpacity
              onPress={() => remove(document.id)}
              accessibilityLabel={`Remove ${document.name}`}
            >
              <Icon name="close" size={16} color={colors.muted} />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  action: {
    flex: 1,
    height: 84,
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#6EE7B7',
    backgroundColor: '#ECFDF5',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  fileAction: {
    borderColor: '#FDBA74',
    backgroundColor: '#FFF7ED',
  },
  actionOff: {
    opacity: 0.45,
  },
  actionText: {
    color: colors.greenDark,
    fontFamily: 'Poppins-Bold',
    fontSize: 13,
  },
  fileText: {
    color: '#C2410C',
  },
  hint: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 8,
  },
  list: {
    marginTop: 10,
    gap: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 8,
  },
  preview: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.line,
  },
  fileIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#D1FAE5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    flex: 1,
    color: colors.ink,
    fontSize: 13,
    fontFamily: 'Poppins-SemiBold',
  },
});
