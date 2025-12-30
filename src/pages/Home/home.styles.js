import { StyleSheet } from 'react-native';
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    color:'#B5ADFF'
  },
  header: {
    height: 110,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#B5ADFF',
    borderBottomWidth: 1,
    borderBottomColor: '#DDD',
  },
  searchInput: {
    flex: 1,
    height: 40,
    marginHorizontal: 10,
    backgroundColor: '#f0f0f0ff',
    borderWidth: 1,
    borderRadius: 20,
    fontSize: 14,
    marginTop: 35
  },
  wrapper: {
    flex: 1,
    padding: 10, // 내부 여백
    marginBottom : 10,
    borderBottomColor: '#000'
  },
  midText_r: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginTop: 10,
    marginLeft : 20,
    marginBottom: 5
  },
  midText_c: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginTop: 5,
    marginLeft : 20,
    marginBottom: 5
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    position: 'absolute',
    left: '50%',
    transform: [{ translateX: -20 }],
  },
  list: {
    paddingVertical: 5,
  },
  item: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomColor: '#EEE',
    borderBottomWidth: 1,
  },
  itemImage: {
    width: 80,
    height: 60,
    borderRadius: 4,
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  description: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  listWrapper: {
    flex: 1,
    marginBottom: 10,
    borderBottomColor: '#DDD',
  },
});
export default styles;