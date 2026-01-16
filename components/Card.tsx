import { View, ViewProps } from 'react-native';

type CardProps = {
  children: React.ReactNode;
} & ViewProps;

export const Card = ({ children, className, ...props }: CardProps) => {
  return (
    <View className={`p-lg rounded-lg bg-white shadow-md ${className || ''}`} {...props}>
      {children}
    </View>
  );
};
