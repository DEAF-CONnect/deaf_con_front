import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function MypageScreen() {
  const [showLogout, setShowLogout] = useState(false);
  const [showText, setShowText] = useState(false);
  const [artistList, setArtistList] = useState([]);
  useEffect(() => {
    const loadArtistList = async () => {
      try {
        const saved = await AsyncStorage.getItem("artistList");
        if(saved) {
          setArtistList(JSON.stringify(saved));
        }
      }catch (e){
        console.log("로드 실패", e)
      }
    }
    loadArtistList();
  }, []);
  useEffect(() => {
    const saveArtistList = async () => {
      try {
        await AsyncStorage.setItem(
          "artistList",
          JSON.stringify(artistList)
        );
      }catch (e){
        console.log("저장 실패", e)
      }
    }
    saveArtistList();
  }, [artistList]);

  
  const logout = () => {
    setShowLogout(!showLogout);
  };
   // X 버튼 누르면 itemBox 추가
  const xToggle = () => {
    const newItem = {
      id: Date.now().toString(),
      text: "",
    };
    setArtistList(prev => [...prev, newItem]);
  };
  const updateValue = (id, value) => {
    setArtistList(prev =>
      prev.map(item =>
        item.id === id ? { ...item, text: value } : item
      )
    );
  };
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style= {styles.topWrapper}>
       {/* 프로필 이미지 */}
        <Image
          source={require('../../assets/images/dami.jpeg')}
          style={styles.profileImage}
        />
        {/* 토글 */}
        <TouchableOpacity onPress={logout}>
          <Image
            source={require('../../assets/Icon/Menu 5 11.png')}
            style={styles.profileImage}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.header}>
        
        {/* 제목 */}
        <Text style={styles.title}>마이페이지</Text>

        {showLogout && (
          <TouchableOpacity style={styles.logoutButton}>
            <Text style={styles.logoutText}>로그아웃</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* 본문 영역 */}
      <View style={styles.content}>
        <Text style={styles.guideText}>좋아하는 아티스트를 입력해주세요 !</Text>
        <View style={styles.divider} />

        {/* 가운데 아이콘 */}
        <View style={styles.circleIcon}>
          <TouchableOpacity onPress={xToggle}>
            <Image
              source={require('../../assets/Icon/X circle.png')}
              style={styles.profileImage}
            />
          </TouchableOpacity>
        </View>
        {artistList.map(item => (
          <View key={item.id} style={styles.itemBox}>
            <Text style={styles.boxTitle}>Favorite Artist</Text>

            <TextInput
              value={item.text}
              onChangeText={(v) => updateValue(item.id, v)}
              placeholder="Enter your favorite artist!"
              placeholderTextColor="#999"
              style={styles.boxInput}
            />
          </View>
        ))}
        {/* 입력창 */}
        {showText &&(
        <TextInput
          placeholder="Enter your favorite artist !"
          placeholderTextColor="#aaa"
          style={styles.input}
        />)}
      </View>
      {/* 하단 탭 (예시용) */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  topWrapper : {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomColor: 0,
    borderBottomWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomColor: '#EAEAEA',
    borderBottomWidth: 1,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  logoutButton: {
    backgroundColor: '#F3F0FF',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  logoutText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7E6FFF',
  },
  content: {
    alignItems: 'center',
    padding: 30,
  },
  guideText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#EAEAEA',
    marginVertical: 10,
  },
  circleIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    marginTop: 20,
    width: '100%',
    backgroundColor: '#F4F4F4',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
  },
  /* 🔥 board.jsx itemBox 스타일 그대로 */
  itemBox: {
    width: '100%',
    backgroundColor: '#FAFAFB',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  boxTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
  },
  boxInput: {
    backgroundColor: '#F4F4F4',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
    backgroundColor: '#fff',
  },
});
