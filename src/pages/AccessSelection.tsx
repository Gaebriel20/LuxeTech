import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AccessSelection() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate('/');
  }, []);
  return null;
}
