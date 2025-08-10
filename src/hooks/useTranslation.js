import React from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Quick translation component for easy text replacement
 * Usage: <T k="hero.title" /> instead of {t('hero.title')}
 */
export const T = ({ k, values = {} }) => {
  const { t } = useTranslation();
  return <>{t(k, values)}</>;
};

/**
 * Hook for easy translation access
 */
export const useT = () => {
  const { t, i18n } = useTranslation();
  return {
    t,
    currentLanguage: i18n.language,
    changeLanguage: i18n.changeLanguage,
    isLoading: i18n.isInitialized === false
  };
};

/**
 * Higher-order component to automatically add translation to any component
 */
export const withTranslation = (Component) => {
  return (props) => {
    const translationProps = useT();
    return <Component {...props} {...translationProps} />;
  };
};

export default { T, useT, withTranslation };
