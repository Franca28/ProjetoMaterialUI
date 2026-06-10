import React from "react";
import OutlinedButton from './components/OutlinedButton';
import ColorButton from './components/ColorButton';
import IconButtons from './components/IconButtons';
import LabelCheckbox from './components/LabelCheckbox';
import ColorCheckbox from './components/ColorCheckbox';
import IndeterminateCheckbox from './components/IndeterminateCheckbox';
import BasicFAB from './components/BasicFAB';
import SizeFAB from './components/SizeFAB';
import AnimationFAB from './components/AnimationFAB';
import CustomRating from './components/CustomRating';
import RadioRating from './components/RadioRating';
import SelectProps from './components/SelectProps';
import RangeSlider from './components/RangeSlider';
import ColorSwitch from './components/ColorSwitch';
import CustomSwitch from './components/CustomSwitch';
import TextFieldIcons from './components/TextFieldIcons';
import MultipleSelectionToggle from './components/MultipleSelectionToggle';

export default function App() {
  return (
    <>
      <OutlinedButton />
      <ColorButton />
      <IconButtons />
      <LabelCheckbox />
      <ColorCheckbox />
      <IndeterminateCheckbox />
      <BasicFAB />
      <SizeFAB />
      <AnimationFAB />
      <CustomRating />
      <RadioRating />
      <SelectProps />
      <RangeSlider />
      <ColorSwitch />
      <CustomSwitch />
      <TextFieldIcons />
      <MultipleSelectionToggle />
    </>
  );
}
