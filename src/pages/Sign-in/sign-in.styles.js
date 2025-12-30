import { StyleSheet } from "react-native";
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center'
  },
  innerContainer: {
    marginTop: 0,
    marginHorizontal: 20
  },
  title: {
    fontSize: 35,
    fontWeight: '600',
    color: '#000',
    marginBottom: 36,
    textAlign: 'center'
  },
  input: {
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
    fontSize: 14,
    color: '#000',
    marginBottom: 30,
    paddingHorizontal: 2,
    backgroundColor: '#dbdfe7ff',
    borderRadius: 10

  },
  button: {
    backgroundColor: '#B5ADFF',
    borderRadius: 20,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footerText: {
    marginTop: 30,
    fontSize: 12,
    color: '#A1A1A1',
    textAlign: 'center',
  },
});

export default styles;