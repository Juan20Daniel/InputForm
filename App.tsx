import { useEffect, useState } from 'react';
import { 
  Keyboard, 
  Pressable, 
  StatusBar, 
  StyleSheet, 
  Text, 
  TextInput, 
  useColorScheme, 
  View,
  ScrollView,
  useWindowDimensions
} from 'react-native';
import Icons from 'react-native-vector-icons/Ionicons';

type Form = Record<string, {value:string, isActive:boolean, isFocus:boolean}>

const App = () => {
  const [ inputActive, setInputActive ] = useState<string|null>(null);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const [ form, setForm ] = useState<Form>({
    "email":{value:'', isActive:false, isFocus: false},
    "name":{value:'', isActive:false, isFocus: false}
  });
  const height = useWindowDimensions().height;
  const isDarkMode = useColorScheme();

   useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true);
    });

    const hideSubscription = Keyboard.addListener('keyboardDidHide', () => {
      removeFocus()
      setKeyboardVisible(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);
  const removeFocus = () => {
    if(form[inputActive!].value === '') {
      setForm(preState => ({
        ...preState,
        [inputActive!]:{...preState[inputActive!], isActive:false}
      }));
    }

    setForm(preState => ({
      ...preState,
      [inputActive!]:{...preState[inputActive!], isFocus:false}
    }));
    Keyboard.dismiss();
  }
  const onChangeValue = (name:string, value:string) => {
    setForm(preState => ({
      ...preState,
      [name]:{...preState[name], value:value}
    }));
  }
  return (
    <>
    <StatusBar barStyle={isDarkMode === 'dark' ? 'light-content' : 'dark-content'} />
  
    <ScrollView style={{flex:1}}>
      <Pressable onPress={() => removeFocus()}>
        <View style={{...styles.container, paddingTop:30, height: height}}>
          <View style={styles.boxInput}>
            <View 
              style={{
                ...styles.inputArea, 
                borderColor: form.email.isFocus ? '#2c273f' : '#bcbee5'
              }}
            >
              <Text style={{...styles.placeholder, opacity: form.email.isActive ? 1 : 0}}>
                Correo electrónico
              </Text>
              <TextInput 
                placeholder='Ingresa tu correo electrónico' 
                style={{
                  ...styles.input, 
                  height: form.email.isActive ? 40 : '100%', 
                  fontSize: form.email.isActive ? 16 : 19
                }}
                value={form.email.value}
                onChangeText={text => onChangeValue('email', text)}
                onFocus={() => {
                  setForm(preState => ({
                    ...preState, email:{...preState.email, isActive:true, isFocus:true}
                  }));
                  setInputActive('email');
                }}
              />
            </View>
            {form.email.value !== '' && 
              <Pressable style={styles.btnClear} onPress={() => {
                if(!form.email.isFocus) setForm(preState => ({
                  ...preState, email:{...preState.email, isActive:false}
                }));
                setForm(preState => ({...preState, email:{...preState.email, value:''}}));
              }}>
                <Icons 
                  name='close-outline' 
                  color='white'
                  size={20}
                />
              </Pressable>
            }
          </View>
        </View>
        {keyboardVisible && <View style={{height: 350}} />}
      </Pressable>
    </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    gap: 20
  },
  boxInput: {
    paddingHorizontal: 20,
    height: 60,
  },
  inputArea: {
    position: 'relative',
    backgroundColor: '#bcbee5',
    justifyContent: 'flex-end',
    width: '100%',
    height: '100%',
    borderRadius: 10,
    borderWidth:2,
  },
  placeholder: {
    position: 'absolute',
    left: 10,
    top: 5,
    fontSize: 12,
    color: '#2c273f',
    zIndex:1,
  },
  input: {
    position: 'absolute',
    width: '100%',
    paddingLeft: 10,
    paddingRight: 55,
    borderRadius: 10,
    zIndex: 1,
  },
  btnClear: {
    position: 'absolute',
    right: 15,
    top: 15,
    backgroundColor: '#2c273f',
    width: 30,
    height: 30,
    borderRadius: 20,
    marginHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex:2
  },
  textBtnClear: {
    color: 'white'
  }
});

export default App;
