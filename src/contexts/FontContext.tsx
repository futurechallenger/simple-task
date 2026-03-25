import { createContext, useContext, useState, ReactNode } from 'react';

interface FontContextType {
  titleFontSize: number;
  descriptionFontSize: number;
  increaseTitleFont: () => void;
  decreaseTitleFont: () => void;
  increaseDescriptionFont: () => void;
  decreaseDescriptionFont: () => void;
}

const FontContext = createContext<FontContextType | undefined>(undefined);

const MIN_FONT_SIZE = 12;
const MAX_FONT_SIZE = 32;
const DEFAULT_TITLE_SIZE = 16;
const DEFAULT_DESCRIPTION_SIZE = 14;

export const useFontContext = () => {
  const context = useContext(FontContext);
  if (!context) {
    throw new Error('useFontContext must be used within FontProvider');
  }
  return context;
};

export function FontProvider({ children }: { children: ReactNode }) {
  const [titleFontSize, setTitleFontSize] = useState(DEFAULT_TITLE_SIZE);
  const [descriptionFontSize, setDescriptionFontSize] = useState(DEFAULT_DESCRIPTION_SIZE);

  const increaseTitleFont = () => {
    setTitleFontSize(prev => Math.min(prev + 2, MAX_FONT_SIZE));
  };

  const decreaseTitleFont = () => {
    setTitleFontSize(prev => Math.max(prev - 2, MIN_FONT_SIZE));
  };

  const increaseDescriptionFont = () => {
    setDescriptionFontSize(prev => Math.min(prev + 2, MAX_FONT_SIZE));
  };

  const decreaseDescriptionFont = () => {
    setDescriptionFontSize(prev => Math.max(prev - 2, MIN_FONT_SIZE));
  };

  return (
    <FontContext.Provider
      value={{
        titleFontSize,
        descriptionFontSize,
        increaseTitleFont,
        decreaseTitleFont,
        increaseDescriptionFont,
        decreaseDescriptionFont,
      }}
    >
      {children}
    </FontContext.Provider>
  );
}
