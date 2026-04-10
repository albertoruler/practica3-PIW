import React from 'react';
import '../styles/Container.css';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  loading?: boolean;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  title,
  loading = false,
}) => {
  return (
    <div className={`container ${className}`}>
      {title && <h2 className="container-title">{title}</h2>}
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Cargando...</p>
        </div>
      ) : (
        children
      )}
    </div>
  );
};
