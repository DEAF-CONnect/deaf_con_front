import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './mypage.styles';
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
