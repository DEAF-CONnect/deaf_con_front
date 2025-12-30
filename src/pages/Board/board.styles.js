import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    height: 110,
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#DDD',
  },

  titleText: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 50,
    marginBottom: 5,
  },

  list: {
    paddingVertical: 5,
  },

  itemBox: {
    backgroundColor: '#FAFAFB',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 15,
    borderWidth: 1,
    borderColor: 'transparent',
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },

  description: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },

  timeText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 10,
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  bottomSheet: {
    width: '100%',
    padding: 20,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    bottom: 0,
  },

  sheetTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },

  input: {
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    padding: 12,
    height: 80,
    textAlignVertical: 'top',
  },

  sendBtn: {
    backgroundColor: '#B5ADFF',
    marginTop: 15,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  sendText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default styles;
