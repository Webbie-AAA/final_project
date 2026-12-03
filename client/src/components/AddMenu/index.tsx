import { Modal, View, Text, Pressable } from "react-native";
import { router } from "expo-router";
import { globalStyles } from "../../styles/globalStyles";

type AddMenuProps = {
  visible: boolean;
  onClose: () => void;
};

export default function AddMenu({ visible, onClose }: AddMenuProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={globalStyles.menuOverlay}>
        <Pressable style={globalStyles.menuBackground} onPress={onClose} />
        <View style={globalStyles.menuContainer}>
          <Pressable
            style={globalStyles.menuItem}
            onPress={() => {
              onClose();
              router.push("/add-category");
            }}
          >
            <Text style={globalStyles.menuText}>Add Category</Text>
          </Pressable>
          <Pressable
            style={globalStyles.menuItem}
            onPress={() => {
              onClose();
              router.push("/add-subcategory");
            }}
          >
            <Text style={globalStyles.menuText}>Add Subcategory</Text>
          </Pressable>
          <Pressable
            style={globalStyles.menuItem}
            onPress={() => {
              onClose();
              router.push("/add-task");
            }}
          >
            <Text style={globalStyles.menuText}>Add Task</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
