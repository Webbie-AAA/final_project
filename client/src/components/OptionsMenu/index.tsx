
import { View, Pressable, StyleSheet, Modal, Text } from "react-native";
import { useState, useRef, useMemo } from "react";
import { useTheme, MD3Theme } from "react-native-paper";

type OptionsMenuProps = {
  onEdit: () => void;
  onDelete: () => void;
};

export default function OptionsMenu({
  onEdit,
  onDelete,
}: OptionsMenuProps) {

  const theme = useTheme<MD3Theme>().colors;

  const styles = useMemo(
    () => createStyles(theme),
    [theme]
  );

  const [menuVisible, setMenuVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const buttonRef = useRef<React.ComponentRef<typeof Pressable>>(null);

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
      <Pressable
        ref={buttonRef}
        onPress={openMenu}
        accessibilityRole="button"
        accessibilityLabel="Open options menu"
      >
        <Text style={styles.menuButton}>⋯</Text>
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
            <Text style={styles.option}>Edit</Text>
          </Pressable>

          <Pressable
            onPress={() => {
              setMenuVisible(false);
              onDelete();
            }}
          >
            <Text style={styles.deleteOption}>Delete</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
}

const createStyles = (theme: MD3Theme["colors"]) =>
  StyleSheet.create({

    menuButton: {
      fontSize: 28,
      paddingHorizontal: 8,
      color: theme.onSurface,
    },

    overlay: {
      flex: 1,
    },

    menu: {
      position: "absolute",
      width: 120,
      backgroundColor: theme.elevation.level3,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.outlineVariant,
      padding: 8,
      elevation: 5,
      shadowColor: theme.shadow,
      shadowOpacity: 0.15,
      shadowRadius: 5,
      shadowOffset: { width: 0, height: 2 },
    },

    option: {
      color: theme.onSurface,
      fontSize: 18,
      padding: 10,
    },

    deleteOption: {
      color: theme.error,
      fontSize: 18,
      padding: 10,
    },

  });
