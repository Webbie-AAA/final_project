import { View, Pressable, StyleSheet, Modal } from 'react-native';
import { useState, useRef } from 'react';
import { ThemedText } from '@/components/themed-text';

type OptionsMenuProps = {
  onEdit: () => void;
  onDelete: () => void;
};

export default function OptionsMenu({onEdit,onDelete,}: OptionsMenuProps) {
  const [menuVisible, setMenuVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const buttonRef = useRef<View>(null);

  function openMenu() {
    buttonRef.current?.measureInWindow((x, y, width, height) => {
      setPosition({
        x: x + width - 120,
        y: y + height,
      });

      setMenuVisible(true);
    });
  }

  return (
    <View>
      <Pressable ref={buttonRef} onPress={openMenu}>
        <ThemedText style={styles.menuButton}>⋯</ThemedText>
      </Pressable>

      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable
          style={styles.overlay}
          onPress={() => setMenuVisible(false)}
        />

        <View
          style={[
            styles.menu,
            { top: position.y, left: position.x },
          ]}
        >
          <Pressable
            onPress={() => {
              setMenuVisible(false);

              setTimeout(() => {
                onEdit();
              }, 300);
            }}
          >
            <ThemedText style={styles.option}>Edit</ThemedText>
          </Pressable>

          <Pressable onPress={() => {
            setMenuVisible(false);
            onDelete();
          }}>
            <ThemedText style={styles.deleteOption}>Delete</ThemedText>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  menuButton: {
  fontSize: 28,
  paddingHorizontal: 8,
  color: '#374151',
  },
  overlay: {
    flex: 1,
  },
  menu: {
    position: 'absolute',
    width: 120,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    padding: 8,
    elevation: 5,
    shadowColor: '#000000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  option: {
    color: 'black',
    fontSize: 14,
    padding: 10,
  },
  deleteOption: {
    color: '#DC2626',
    fontSize: 14,
    padding: 10,
  },
});