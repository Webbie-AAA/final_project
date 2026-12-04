import { StyleSheet, View, Pressable } from 'react-native';
import Timer from '@/components/Timer';
import TimerButton from '@/components/TimerButton';
import ButtonsRow from '@/components/ButtonsRow';
import TimeReferences from '@/components/TimerReferences';
import { useLocalSearchParams, useRouter } from 'expo-router';

const DATA = {
  timer: 450000,
};

export default function TimerScreen() {
  const router = useRouter();

  const {
    task_id,
    task_title,
    subcategory_name,
    category_name
  } = useLocalSearchParams<{
    task_id: string;
    task_title: string;
    subcategory_name: string;
    category_name: string;
  }>();

  function handleFinish() {
    router.replace({
      pathname: '/timeSubmission/[id]',
      params: {
        id: task_id,
        taskName: task_title,
        categoryName: category_name,
        lastDuration: '600',
        actualDuration: String(DATA.timer / 1000)
      }
    });
  }

  return (
    <View style={styles.container}>

      <TimeReferences
        type="Category"
        type_name={category_name}
      />

      <TimeReferences
        type="Subcategory"
        type_name={subcategory_name}
      />

      <TimeReferences
        type="Task"
        type_name={task_title}
      />

      <View style={styles.watchContainer}>
        <Timer interval={DATA.timer} />
      </View>

      <ButtonsRow>

        <TimerButton
          title="Start"
          color="#004D61"
          background="#F0F0F0"
        />

        <Pressable onPress={handleFinish}>
          <TimerButton
            title="Finish"
            color="#F0F0F0"
            background="#004D61"
          />
        </Pressable>

      </ButtonsRow>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#BBDEFB',
    alignItems: 'center',
    paddingTop: 70,
    paddingHorizontal: 24,
  },

  watchContainer: {
    backgroundColor: 'black',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#D0D0D0',
    padding: 30,
    marginBottom: 20,
  },
});