import { View, Pressable, StyleSheet } from 'react-native';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';

type OptionsMenuProps = {
  onEdit: () => void;
  onDelete: () => void;
};

export default function OptionsMenu({onEdit,onDelete,}: OptionsMenuProps) {
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <View>
      <Pressable onPress={() => setMenuVisible(!menuVisible)}>
        <ThemedText style={styles.menuButton}>⋯</ThemedText>
      </Pressable>

      {menuVisible && (
        <View style={styles.menu}>
          <Pressable onPress={() => {
            setMenuVisible(false);
            onEdit();
          }}>
            <ThemedText style={styles.option}>Edit</ThemedText>
          </Pressable>

          <Pressable onPress={() => {
            setMenuVisible(false);
            onDelete();
          }}>
            <ThemedText style={styles.deleteOption}>Delete</ThemedText>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  menuButton: {
    fontSize: 28,
    color: 'black',
    paddingHorizontal: 8,
  },
  menu: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    padding: 12,
  },
  option: {
    color: 'black',
    paddingVertical: 8,
  },
  deleteOption: {
    color: 'red',
    paddingVertical: 8,
  },
});