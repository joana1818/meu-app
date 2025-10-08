import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Alert,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

const makeupTemplates = [
  {
    title: "Pele e beleza",
    image:
      "https://images.pexels.com/photos/301367/pexels-photo-301367.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=180",
    summary: "Aprenda a fazer o delineado perfeito para destacar seus olhos.",
  },
  {
    title: "Contorno e Iluminação",
    image:
      "https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=180",
    summary: "Técnicas de contorno e iluminação para um rosto mais esculpido.",
  },
  {
    title: "Cores intensas",
    image:
      "https://images.pexels.com/photos/1327689/pexels-photo-1327689.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=180",
    summary: "Como escolher o batom vermelho ideal para cada ocasião.",
  },
  {
    title: "Sobrancelhas Definidas",
    image:
      "https://images.pexels.com/photos/2732197/pexels-photo-2732197.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=180",
    summary: "Dicas para deixar suas sobrancelhas mais definidas e naturais.",
  },

  {
    title: "Contorno e Iluminação",
    image:
      "https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=180",
    summary: "Técnicas de contorno e iluminação para um rosto mais esculpido.",
  },
];


const randomComments = [
  "Adorei essa dica!",
  "Vou tentar fazer assim!",
  "Muito útil, obrigada!",
  "Esse tutorial é incrível!",
  "Amei o resultado!",
];

const Post = ({ data, onAddComment }) => {
  const [comment, setComment] = useState("");

  return (
    <View style={styles.post}>
      <Text style={styles.title}>{data.title}</Text>
      <Image source={{ uri: data.image }} style={styles.image} />
      <Text style={styles.summary}>{data.summary}</Text>

    
      {data.comments.length > 0 && (
        <View style={styles.commentsContainer}>
          {data.comments.map((comment, index) => (
            <Text key={index} style={styles.comment}>
              💬 {comment}
            </Text>
          ))}
        </View>
      )}

  
      <TextInput
        style={styles.input}
        placeholder="Escreva um comentário..."
        value={comment}
        onChangeText={setComment}
      />
      <Button
        title="Comentar"
        onPress={() => {
          if (comment.trim() === "") return;
          onAddComment(data.id, comment);
          setComment("");
        }}
      />
    </View>
  );
};

export default function App() {
 
  const [posts, setPosts] = useState(() =>
    Array.from({ length: 500 }).map((_, i) => {
      const template = makeupTemplates[i % makeupTemplates.length];
      return {
        id: i + 1,
        title: template.title,
        image: template.image,
        summary: template.summary,
        comments: [],
      };
    })
  );

  
  const handleAddComment = (postId, comment) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, comment] }
          : post
      )
    );
  };

 
  const handleOnEndReached = () => {
    const post250 = posts.find((post) => post.id === 250);
    if (!post250) return;

    
    const randomPostIndex = Math.floor(Math.random() * 249); 
    const randomPost = posts[randomPostIndex];

    
    const randomComment =
      randomComments[Math.floor(Math.random() * randomComments.length)];

    
    if (randomPost.comments.includes(randomComment)) return;

   
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === randomPost.id
          ? { ...post, comments: [...post.comments, randomComment] }
          : post
      )
    );

   
    Alert.alert(
      "Novo comentário!",
      `Um comentário foi adicionado no post #${randomPost.id}: "${randomComment}"`
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Post data={item} onAddComment={handleAddComment} />
        )}
        onEndReachedThreshold={0.5}
        onEndReached={handleOnEndReached}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fdf6f9",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
  },
  post: {
    backgroundColor: "#fff0f5",
    width: width * 0.85,
    borderRadius: 15,
    padding: 15,
    marginVertical: 8,
    alignSelf: "center",
    shadowColor: "#db7093",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  title: {
    fontWeight: "700",
    fontSize: 18,
    color: "#d1477b",
    textAlign: "center",
    marginBottom: 8,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginBottom: 8,
  },
  summary: {
    fontSize: 14,
    color: "#7b4f65",
    textAlign: "center",
    marginBottom: 12,
  },
  commentsContainer: {
    marginBottom: 10,
  },
  comment: {
    fontSize: 13,
    color: "#a75d83",
    marginBottom: 3,
  },
  input: {
    borderWidth: 1,
    borderColor: "#dba0c2",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 14,
    marginBottom: 6,
    color: "#6a4a5b",
  },
});
