import React from "react";
import "./App.css";
import OutlinedButton from "./components/OutlinedButton";
import ColorButton from "./components/ColorButton";
import IconButtons from "./components/IconButtons";
import LabelCheckbox from "./components/LabelCheckbox";
import ColorCheckbox from "./components/ColorCheckbox";
import IndeterminateCheckbox from "./components/IndeterminateCheckbox";
import BasicFAB from "./components/BasicFAB";
import SizeFAB from "./components/SizeFAB";
import AnimationFAB from "./components/AnimationFAB";
import CustomRating from "./components/CustomRating";
import RadioRating from "./components/RadioRating";
import SelectProps from "./components/SelectProps";
import RangeSlider from "./components/RangeSlider";
import ColorSwitch from "./components/ColorSwitch";
import CustomSwitch from "./components/CustomSwitch";
import TextFieldIcons from "./components/TextFieldIcons";
import MultipleSelectionToggle from "./components/MultipleSelectionToggle";

export default function App() {
  return (
    <div className="container">
      <div className="component"><OutlinedButton /></div>
      <div className="component"><ColorButton /></div>
      <div className="component"><IconButtons /></div>
      <div className="component"><LabelCheckbox /></div>
      <div className="component"><ColorCheckbox /></div>
      <div className="component"><IndeterminateCheckbox /></div>
      <div className="component"><BasicFAB /></div>
      <div className="component"><SizeFAB /></div>
      <div className="component"><AnimationFAB /></div>
      <div className="component"><CustomRating /></div>
      <div className="component"><RadioRating /></div>
      <div className="component"><SelectProps /></div>
      <div className="component"><RangeSlider /></div>
      <div className="component"><ColorSwitch /></div>
      <div className="component"><CustomSwitch /></div>
      <div className="component"><TextFieldIcons /></div>
      <div className="component"><MultipleSelectionToggle /></div>
    </div>
  );
}
