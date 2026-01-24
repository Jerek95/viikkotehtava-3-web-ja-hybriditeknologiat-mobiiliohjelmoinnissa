import { Appbar } from 'react-native-paper';
import { getHeaderTitle } from '@react-navigation/elements';

export default function AppBar({ navigation, route, options, back }) {
    return(
        <Appbar.Header>
            {back ? <Appbar.BackAction onPress={navigation.goBack} /> : <Appbar.Action onPress={navigation.forward} icon={"arrow"}/>}
            <Appbar.Content title="MD Nav Demo" />
        </Appbar.Header>
    );
}