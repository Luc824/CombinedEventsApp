import React from "react";

type SwipeableTabWrapperProps = {
  tabIndex: 0 | 1 | 2;
  children: React.ReactNode;
};

/** Native tabs stay tap-only. Horizontal swipes were stealing ranking form scrolls. */
export default function SwipeableTabWrapper({
  children,
}: SwipeableTabWrapperProps) {
  return <>{children}</>;
}
