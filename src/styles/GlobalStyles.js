import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #f9f9f1;
    color: #333;
    line-height: 1.6;
  }

  html {
    scroll-behavior: smooth;
  }

  /* Color variables */
  :root {
    --primary-color: #1f2278;
    --secondary-color: #0284c7;
    --accent-color: #f97316;
    --light-bg: #f9f9f1;
    --white: #ffffff;
    --dark-text: #1a1a1a;
  }

  /* Headings */
  h1, h2, h3, h4, h5, h6 {
    font-weight: 600;
    margin-bottom: 1rem;
    color: var(--primary-color);
  }

  h1 {
    font-size: 2.5rem;
  }

  h2 {
    font-size: 2rem;
  }

  h3 {
    font-size: 1.5rem;
  }

  /* Paragraphs */
  p {
    margin-bottom: 1rem;
    color: #666;
  }

  /* Links */
  a {
    color: var(--secondary-color);
    text-decoration: none;
    transition: all 0.3s ease;

    &:hover {
      color: var(--accent-color);
    }
  }

  /* Buttons */
  button, .btn {
    font-family: inherit;
    cursor: pointer;
    border: none;
    border-radius: 8px;
    transition: all 0.3s ease;
    padding: 0.75rem 1.5rem;
    font-weight: 600;

    &:hover {
      transform: translateY(-2px);
    }

    &:active {
      transform: translateY(0);
    }
  }

  /* Container */
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  /* Section spacing */
  section {
    padding: 60px 0;
  }

  /* Cards */
  .card {
    background: white;
    border-radius: 12px;
    padding: 2rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;

    &:hover {
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
      transform: translateY(-4px);
    }
  }

  /* Images */
  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  /* Utilities */
  .text-center {
    text-align: center;
  }

  .mt-4 {
    margin-top: 2rem;
  }

  .mb-4 {
    margin-bottom: 2rem;
  }

  .py-5 {
    padding-top: 3rem;
    padding-bottom: 3rem;
  }

  /* Responsive */
  @media (max-width: 768px) {
    h1 {
      font-size: 1.8rem;
    }

    h2 {
      font-size: 1.5rem;
    }

    section {
      padding: 40px 0;
    }
  }
`;

