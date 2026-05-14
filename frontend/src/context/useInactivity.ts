"use client";

import { useEffect, useRef, useState } from 'react';
import { useAuth } from './AuthContext';

export function useInactivity(warningTimeSeconds: number, logoutTimeSeconds: number) {
  const { logout, user } = useAuth();
  const [showWarning, setShowWarning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(logoutTimeSeconds);
  
  const warningTimer = useRef<any>(null);
  const logoutTimer = useRef<any>(null);
  const countdownTimer = useRef<any>(null);

  const resetTimers = () => {
    if (!user) return;
    
    setShowWarning(false);
    setTimeLeft(logoutTimeSeconds);
    
    if (warningTimer.current) clearTimeout(warningTimer.current);
    if (logoutTimer.current) clearTimeout(logoutTimer.current);
    if (countdownTimer.current) clearInterval(countdownTimer.current);

    warningTimer.current = setTimeout(() => {
      setShowWarning(true);
      startCountdown();
    }, warningTimeSeconds * 1000);

    logoutTimer.current = setTimeout(() => {
      logout();
    }, (warningTimeSeconds + logoutTimeSeconds) * 1000);
  };

  const startCountdown = () => {
    countdownTimer.current = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
  };

  useEffect(() => {
    if (!user) return;

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    const handleActivity = () => resetTimers();

    events.forEach(event => window.addEventListener(event, handleActivity));
    resetTimers();

    return () => {
      events.forEach(event => window.removeEventListener(event, handleActivity));
      if (warningTimer.current) clearTimeout(warningTimer.current);
      if (logoutTimer.current) clearTimeout(logoutTimer.current);
      if (countdownTimer.current) clearInterval(countdownTimer.current);
    };
  }, [user]);

  return { showWarning, timeLeft };
}
