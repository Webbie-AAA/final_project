import { useState } from 'react'
import { View, Text, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, StyleSheet } from "react-native"
import Animated, { SlideInDown, Easing, FadeIn } from "react-native-reanimated"

const CHATBOT_API_URL = process.env.EXPO_PUBLIC_CHATBOT_API_URL;

export default function ChatBot() {
    const [question, setQuestion] = useState("")
    const [messages, setMessages] = useState<{ text: string; tasks?: any[]; sender: "user" | "bot" }[]>([])
    const [loading, setLoading] = useState(false)

    const sendMessage = async () => {
        const userQuestion = question
        setMessages(previous => [...previous, { text: userQuestion, sender: "user" }])
        setQuestion("")
        setLoading(true)

        try {
            console.log("CHATBOT_API_URL:", CHATBOT_API_URL);

            const response = await fetch(`${CHATBOT_API_URL}/chat/question`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question: userQuestion })
            })

            const data = await response.json()
            setMessages(previous => [...previous, { text: data.answer, tasks: data.tasks, sender: "bot" }])

        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
<<<<<<< HEAD
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.header}>
        <Text style = {styles.title}>
          <br></br>
        
        </Text>
        <Text style = {styles.subtitle}>
          
        </Text>
      </View>
    <ScrollView style={styles.chatArea} contentContainerStyle={styles.messagesContainer} keyboardShouldPersistTaps="handled">
        {messages.length === 0 && (
        <View style={styles.welcome}>
            <Text style={styles.welcomeTitle}>
              Hello!
            </Text>
            <Text style={styles.welcomeText}>
              How can I help you today?
            </Text>
        </View>)}
        
        {messages.map((message, index) => (
        <Animated.View key={index} entering={SlideInDown.easing(Easing.out(Easing.exp)).duration(400)} style={[styles.messageBubble, message.sender === "user"? styles.userBubble: styles.botBubble]}>
            <Text style={styles.messageText}>
              {message.text}
            </Text>
            {message.tasks?.map((task, index) => (
              <TouchableOpacity key={task.task_id ?? index} style={styles.taskCard}  onPress={() => {console.log("Selected task ID:", task.task_id);}}>
                <Text style={styles.taskTitle}>
                  {task.task_name}
                </Text>
                <Text>
                  Duration: {task.last_duration} minutes
                </Text>
                <Text>
                  Category: {task.category_name}
                </Text>
                <Text>
                  Subcategory: {task.subcategory_name}
                </Text>
              </TouchableOpacity>
              
            ))}
        </Animated.View>))}
        
        {loading && (
        <Animated.View entering={FadeIn.delay(450).duration(200)}>
          <Text style={styles.loadingText}>
            Thinking...
          </Text>
        </Animated.View>
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput style={styles.input} placeholder="Ask a question..." value={question} onChangeText={setQuestion}/>
        <Pressable style={styles.sendButton} onPress={sendMessage} disabled={loading || !question.trim()}>
          <Text style={styles.sendIcon}>➤</Text>
        </Pressable>
      </View>
      <View style={styles.break}>
        <br></br>
      </View>
    </KeyboardAvoidingView>
  );
=======
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >

            <ScrollView
                style={styles.chatArea}
                contentContainerStyle={styles.messagesContainer}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
            >

                {messages.length === 0 && (
                    <View style={styles.welcome}>
                        <Text style={styles.welcomeTitle}>
                            Hello!
                        </Text>
                        <Text style={styles.welcomeText}>
                            How can I help you today?
                        </Text>
                    </View>
                )}

                {messages.map((message, index) => (
                    <Animated.View
                        key={index}
                        entering={SlideInDown.easing(Easing.out(Easing.exp)).duration(400)}
                        style={[
                            styles.messageBubble,
                            message.sender === "user" ? styles.userBubble : styles.botBubble
                        ]}
                    >
                        <Text style={styles.messageText}>
                            {message.text}
                        </Text>

                        {message.tasks?.map((task, index) => (
                            <TouchableOpacity
                                key={task.task_id ?? index}
                                style={styles.taskCard}
                                onPress={() => {
                                    console.log("Selected task ID:", task.task_id);
                                }}
                            >
                                <Text style={styles.taskTitle}>
                                    {task.task_name}
                                </Text>
                                <Text>
                                    Duration: {task.last_duration} minutes
                                </Text>
                                <Text>
                                    Category: {task.category_name}
                                </Text>
                                <Text>
                                    Subcategory: {task.subcategory_name}
                                </Text>
                            </TouchableOpacity>
                        ))}

                    </Animated.View>
                ))}

                {loading && (
                    <Animated.View entering={FadeIn.delay(450).duration(200)}>
                        <Text style={styles.loadingText}>
                            Thinking...
                        </Text>
                    </Animated.View>
                )}

            </ScrollView>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Ask a question..."
                    value={question}
                    onChangeText={setQuestion}
                    multiline
                />

                <Pressable
                    style={styles.sendButton}
                    onPress={sendMessage}
                    disabled={loading || !question.trim()}
                >
                    <Text style={styles.sendIcon}>➤</Text>
                </Pressable>
            </View>

        </KeyboardAvoidingView>
    );
>>>>>>> a8d0b49c32f6742b0fd01cd6c53cb2a2ba1298bb
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F6FA"
    },

<<<<<<< HEAD
  header: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: "#F5F6FA",
    borderBottomWidth: 1,
    borderBottomColor: "#F5F6FA"
  },
=======
    header: {
        paddingTop: 20,
        paddingBottom: 20,
        paddingHorizontal: 20,
        backgroundColor: "#6ac2f1",
        borderBottomWidth: 1,
        borderBottomColor: "#F5F6FA"
    },
>>>>>>> a8d0b49c32f6742b0fd01cd6c53cb2a2ba1298bb

    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#222"
    },

    subtitle: {
        fontSize: 14,
        color: "#777",
        marginTop: 5
    },

    chatArea: {
        flex: 1
    },

    messagesContainer: {
        padding: 16,
        flexGrow: 1,
        justifyContent: "flex-start"
    },

    welcome: {
        alignItems: "center",
        marginTop: 80
    },

    welcomeTitle: {
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 10
    },

    welcomeText: {
        fontSize: 16,
        color: "#777"
    },

    messageBubble: {
        padding: 14,
        borderRadius: 18,
        marginBottom: 12,
        maxWidth: "85%"
    },

    userBubble: {
        backgroundColor: "#356AE6",
        alignSelf: "flex-end",
        borderBottomRightRadius: 4
    },

    botBubble: {
        backgroundColor: "#FFFFFF",
        alignSelf: "flex-start",
        borderBottomLeftRadius: 4
    },

<<<<<<< HEAD
  messageText: {
    fontSize: 15,
    color: "#000000",
    lineHeight: 22
  },
=======
    messageText: {
        fontSize: 15,
        color: "#000000",
        lineHeight: 22
    },
>>>>>>> a8d0b49c32f6742b0fd01cd6c53cb2a2ba1298bb

    loadingText: {
        color: "#888",
        marginBottom: 12,
        fontStyle: "italic"
    },

    inputContainer: {
        flexDirection: "row",
        alignItems: "flex-end",
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: "#E5E5E5"
    },

    input: {
        flex: 1,
        backgroundColor: "#F1F2F6",
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        minHeight: 45,
        maxHeight: 120,
        color: "#222"
    },

    sendButton: {
        backgroundColor: "#356AE6",
        width: 45,
        height: 45,
        borderRadius: 25,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 10
    },

<<<<<<< HEAD
  sendIcon: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },
  taskCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    marginVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#DDDDDD"
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5
  },
  break: {
    backgroundColor: "#FFFFFF"
  }
=======
    sendIcon: {
        color: "#FFFFFF",
        fontSize: 22,
        fontWeight: "bold",
    },

    taskCard: {
        backgroundColor: "#FFFFFF",
        padding: 15,
        marginVertical: 8,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#DDDDDD"
    },

    taskTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 5
    }
>>>>>>> a8d0b49c32f6742b0fd01cd6c53cb2a2ba1298bb
});