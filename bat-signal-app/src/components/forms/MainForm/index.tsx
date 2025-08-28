import { Text, TextInput, View, Image } from "react-native";
import batmanLogoCorner from "./../../../assets/batman_logo_canto.png"

import { BatButton } from "../../BatButton";
import styles from "./MainFormStyles";
import React from "react";
import InputWithLabel from "./../../InputWithLabel";

interface FormProps {
    onClose: () => void;
};


function MainForm({ onClose }: FormProps) {
    return (
        <>
            <View style={[styles.centered, styles.backgroundShadow]}>
                <View style={
                    { padding: 20, justifyContent: 'center', alignItems: 'center', alignSelf: 'flex-start' }
                }>
                    <Image style={{ width: 75, height: 75, resizeMode: 'contain' }} source={batmanLogoCorner}></Image>
                </View>
                <View style={[styles.containerForm]}>
                    <InputWithLabel label="Nome" />
                    <InputWithLabel label="Telefone" isNumeric={true} placeHolder="(12) 93456-7890" />
                    <InputWithLabel label="Localização atual" placeHolder="endereço aproximado" height={80} />
                    <InputWithLabel label="Observação" height={80} />
                    <BatButton handler={onClose} textButton="ENVIAR" />
                </View>
            </View>
        </>
    );
}

export default MainForm;