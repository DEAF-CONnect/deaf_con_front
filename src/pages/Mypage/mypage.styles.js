import { StyleSheet } from "react-native";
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
export default styles;