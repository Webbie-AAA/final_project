import { Modal, View, TextInput, StyleSheet, Button } from 'react-native';
import { useState, useEffect } from 'react';
import { ThemedText } from '@/components/themed-text';

type EditNameModalProps = {
  visible: boolean;
  name: string;
  onSave: (newName: string) => void;
  onClose: () => void;
};

export default function EditNameModal({visible,name,onSave,onClose}: EditNameModalProps) {

  const [newName, setNewName] = useState(name);

  useEffect(() => {
    setNewName(name);
  }, [name, visible]);

  return (
    <Modal
      visible={visible}
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>

          <ThemedText style={styles.title}>
            Edit name
          </ThemedText>

          <TextInput
            style={styles.input}
            value={newName}
            onChangeText={setNewName}
          />

          <View style={styles.buttons}>
            <Button title="Cancel" onPress={onClose} />

            <Button
              title="Save"
              onPress={() => onSave(newName.trim())}
              disabled={!newName.trim()}
            />
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: 'black',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: 'black',
    marginBottom: 16,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});