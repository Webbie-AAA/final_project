import { useState } from 'react'
import { View, Text, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, StyleSheet } from "react-native"
import Animated, { SlideInDown, Easing, FadeIn } from "react-native-reanimated"
import { SafeAreaView } from "react-native-safe-area-context"
import { useHeaderHeight } from "@react-navigation/elements"

const CHATBOT_API_URL = process.env.EXPO_PUBLIC_CHATBOT_API_URL;

export default function ChatBot() {
    const [question, setQuestion] = useState("")
    const [messages, setMessages] = useState<{ text: string; tasks?: any[]; sender: "user" | "bot" }[]>([])
    const [loading, setLoading] = useState(false)

    const headerHeight = useHeaderHeight()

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
        <SafeAreaView style={styles.safeArea} edges={["bottom"]}>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
                keyboardVerticalOffset={Platform.OS === 'ios' ? headerHeight : 0}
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
                        placeholderTextColor="#888"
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

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    safeArea: {
        flex: 1,
        backgroundColor: "#FFFFFF"
    },

    container: {
        flex: 1,
        backgroundColor: "#F5F6FA"
    },

    header: {
        paddingTop: 20,
        paddingBottom: 20,
        paddingHorizontal: 20,
        backgroundColor: "#6ac2f1",
        borderBottomWidth: 1,
        borderBottomColor: "#F5F6FA"
    },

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
        padding: 20,
        flexGrow: 1,
        justifyContent: "flex-start"
    },

    welcome: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    },

    welcomeTitle: {
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 10
    },

    welcomeText: {
        fontSize: 16,
        color: "#777",
        textAlign: "center"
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

    messageText: {
        fontSize: 15,
        color: "#000000",
        lineHeight: 22
    },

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
        borderRadius: 25,
        paddingHorizontal: 18,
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

});