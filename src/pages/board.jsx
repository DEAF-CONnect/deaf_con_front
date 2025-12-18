import React, { useState } from 'react';
import { Modal, Pressable, View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';

const initialData = [
  { id: '1', name: '0322gegi', message: 'where is the toilet ?', date: '08:19 PM', reply: '' },
  { id: '2', name: 'Nashvillle', message: 'where should i go to find concert staff ?', date: '02:47 PM', reply: '' },
  { id: '3', name: 'jayeon1111', message: "콘서트에서 안내원을 찾고 싶어요 !", date: '06:14 PM', reply: '' },
  { id: '4', name: 'iamjinhyeon', message: "다들 지금 어디에 계세요 ?!", date: '04:00 PM', reply: '' },
  { id: '5', name: 'mimiS2', message: "나 앱 접속이 느린 것같아요 !", date: '05:00 PM', reply: '' },
];

export default function BoardScreen() {
  const [data, setData] = useState(initialData);
  const [selectedItem, setSelectedItem] = useState(null);
  const [reply, setReply] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const openReplyBox = (item) => {
    setSelectedItem(item);
    setReply(item.reply || ""); // 기존 reply가 있으면 불러오기
    setModalVisible(true);
  };

  const sendReply = () => {
    // 선택된 item에 reply 저장
    setData(prev =>
      prev.map(i => i.id === selectedItem.id ? { ...i, reply } : i)
    );
    setModalVisible(false);
  };

  const MessageItem = ({ item }) => (
    <TouchableOpacity style={styles.itemBox} onPress={() => openReplyBox(item)}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.name}</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={styles.description}>{item.message}</Text>
          <Text style={styles.timeText}>{item.date}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titleText}>게시판</Text>
      </View>

      <FlatList
        data={data}
        renderItem={MessageItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        nestedScrollEnabled={true}
      />

      <Modal visible={modalVisible} animationType="slide" transparent>
        <Pressable style={styles.modalBackground} onPress={() => setModalVisible(false)} />

        <View style={styles.bottomSheet}>
          <Text style={styles.sheetTitle}>Reply to {selectedItem?.name}</Text>
          <TextInput
            style={styles.input}
            placeholder="답장을 입력하세요..."
            value={reply}
            onChangeText={setReply}
            multiline
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendReply}>
            <Text style={styles.sendText}>보내기</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { height: 110, paddingHorizontal: 20, justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: '#DDD' },
  titleText: { fontSize: 20, fontWeight: '600', marginTop: 50, marginBottom: 5 },
  list: { paddingVertical: 5 },
  itemBox: { backgroundColor: '#FAFAFB', borderRadius: 10, padding: 15, marginVertical: 10, marginHorizontal: 15, borderWidth: 1, borderColor: 0 },
  textContainer: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600', color: '#000' },
  description: { fontSize: 14, color: '#333', flex: 1 },
  timeText: { fontSize: 12, color: '#999', marginLeft: 10 },
  modalBackground: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  bottomSheet: { width: '100%', padding: 20, backgroundColor: '#FFF', borderTopLeftRadius: 20, borderTopRightRadius: 20, position: 'absolute', bottom: 0 },
  sheetTitle: { fontSize: 18, fontWeight: '600', marginBottom: 10 },
  input: { backgroundColor: '#F2F2F2', borderRadius: 10, padding: 12, height: 80, textAlignVertical: 'top' },
  sendBtn: { backgroundColor: '#B5ADFF', marginTop: 15, paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  sendText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
