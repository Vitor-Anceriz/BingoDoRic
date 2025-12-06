import { useAppDispatch } from "@/lib/hooks";
import { Action } from "@reduxjs/toolkit";
import React from "react";

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>{
  action: Action;
  children: React.ReactNode;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  action,
  children,
  ...props
}) => {
  const dispatch = useAppDispatch();

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(action);
  };

  return <button {...props} onClick={handleClick}>{children}</button>;
};

export default ActionButton;
