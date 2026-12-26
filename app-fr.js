// Casa Spadaro – l'app.
'use strict';

const API = (window.CASA || {}).url;
const ICONE = {"bell": "<path d=\"M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15zM10 21h4\"/>", "edit": "<path d=\"M4 20h4L19 9l-4-4L4 16v4zM13.500 6.500l4 4\"/>", "mic": "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"12\" rx=\"3\"/><path d=\"M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3.5M8.5 21.5h7\"/>", "cal": "<rect x=\"3\" y=\"4.5\" width=\"18\" height=\"16.5\" rx=\"1.5\"/><path d=\"M3 9.5h18M8 2.5v4M16 2.5v4M7.5 13h1M11.5 13h1M15.5 13h1M7.5 17h1M11.5 17h1\"/>", "star": "<circle cx=\"12\" cy=\"9\" r=\"6.5\"/><path d=\"M8 14.5 7 22l5-2.5 5 2.5-1-7.5\"/><path d=\"m12 5.8 1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z\"/>", "pin": "<path d=\"M12 22S4.5 14.6 4.5 9.5a7.5 7.5 0 0 1 15 0C19.5 14.600 12 22 12 22z\"/><circle cx=\"12\" cy=\"9.500\" r=\"2.600\"/>", "book": "<path d=\"M12 6C10 4 7 3.500 3 3.800v14.400c4-.3 7 .2 9 2.200 2-2 5-2.500 9-2.200V3.800c-4-.3-7 .2-9 2.200zM12 6v14.400\"/>", "plus": "<path d=\"M12 4v16M4 12h16\"/>", "back": "<path d=\"m14.500 5-7 7 7 7\"/>", "next": "<path d=\"m9.500 5 7 7-7 7\"/>", "pot": "<path d=\"M4 10h16v7.500a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 17.500zM2 12.500h2M20 12.500h2M8.500 3c-1 1.500 1 2.500 0 4M12 3c-1 1.500 1 2.500 0 4M15.500 3c-1 1.500 1 2.500 0 4\"/>", "gift": "<path d=\"M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7C9 7 7 6 7.500 4.200 8.200 2.200 11 3 12 7c1-4 3.800-4.800 4.500-2.800C17 6 15 7 12 7z\"/>", "photo": "<rect x=\"6\" y=\"3\" width=\"15\" height=\"13\"/><path d=\"M17 20H3V7M6.500 14l4.500-4.500 3.500 3.500 2-2 4 4\"/><circle cx=\"16.500\" cy=\"7\" r=\"1.300\"/>", "case": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"12\" rx=\"1.500\"/><path d=\"M8.500 8V4.500h7V8M8 8v12M16 8v12\"/>", "x": "<path d=\"m6 6 12 12M18 6 6 18\"/>", "play": "<path d=\"M8 5v14l11-7z\" fill=\"currentColor\"/>", "pause": "<path d=\"M8.500 5v14M15.500 5v14\"/>"};
const LOGO = "<svg class=\"logo\" viewBox=\"0 4 117 43\" fill=\"currentColor\" role=\"img\" aria-label=\"casa Spadaro\"><path d=\"M 43.12 15.55 C 42.09 15.55 41.16 15.33 40.32 14.91 C 39.49 14.47 38.83 13.87 38.36 13.10 C 37.88 12.33 37.64 11.44 37.64 10.44 C 37.64 9.43 37.86 8.55 38.32 7.78 C 38.78 7.03 39.39 6.42 40.17 5.99 C 40.94 5.55 41.80 5.33 42.75 5.33 C 43.48 5.33 44.18 5.46 44.84 5.72 C 45.50 5.97 46.05 6.36 46.51 6.89 L 45.98 7.41 C 45.59 6.98 45.13 6.65 44.59 6.42 C 44.05 6.19 43.43 6.07 42.75 6.07 C 41.95 6.07 41.22 6.25 40.56 6.63 C 39.90 6.99 39.38 7.50 39.00 8.16 C 38.61 8.81 38.42 9.57 38.42 10.44 C 38.42 11.30 38.63 12.06 39.04 12.72 C 39.46 13.38 40.02 13.89 40.73 14.27 C 41.44 14.64 42.23 14.82 43.12 14.82 C 43.84 14.82 44.50 14.69 45.09 14.42 C 45.69 14.17 46.28 13.82 46.86 13.39 L 46.86 14.28 C 46.33 14.69 45.76 15.00 45.14 15.22 C 44.51 15.44 43.84 15.55 43.12 15.55 Z M 43.12 15.55 M 53.21 15.55 C 52.27 15.55 51.42 15.33 50.66 14.91 C 49.91 14.47 49.31 13.87 48.87 13.10 C 48.42 12.33 48.20 11.44 48.20 10.44 C 48.20 9.43 48.42 8.55 48.87 7.78 C 49.31 7.03 49.91 6.42 50.66 5.99 C 51.42 5.55 52.27 5.33 53.21 5.33 C 54.17 5.33 55.04 5.57 55.82 6.05 C 56.61 6.52 57.21 7.16 57.62 7.97 L 57.74 7.97 L 58.02 5.53 L 58.45 5.53 L 58.45 15.33 L 57.66 15.33 L 57.66 13.03 L 57.55 13.03 C 57.12 13.82 56.53 14.43 55.76 14.88 C 55.00 15.33 54.15 15.55 53.21 15.55 Z M 53.32 14.82 C 54.12 14.82 54.85 14.64 55.51 14.27 C 56.16 13.89 56.68 13.38 57.07 12.72 C 57.45 12.06 57.65 11.30 57.65 10.44 C 57.65 9.57 57.45 8.81 57.07 8.16 C 56.68 7.50 56.16 6.99 55.51 6.63 C 54.85 6.25 54.12 6.07 53.32 6.07 C 52.52 6.07 51.79 6.25 51.13 6.63 C 50.48 6.99 49.96 7.50 49.57 8.16 C 49.18 8.81 48.99 9.57 48.99 10.44 C 48.99 11.30 49.18 12.06 49.55 12.72 C 49.94 13.38 50.46 13.89 51.12 14.27 C 51.78 14.64 52.52 14.82 53.32 14.82 Z M 53.32 14.82 M 64.43 15.55 C 63.65 15.55 62.93 15.43 62.27 15.19 C 61.60 14.94 61.02 14.64 60.53 14.28 L 60.85 13.64 C 61.27 13.99 61.79 14.28 62.41 14.52 C 63.02 14.76 63.68 14.88 64.39 14.88 C 65.18 14.88 65.79 14.71 66.24 14.36 C 66.69 14.01 66.93 13.56 66.93 13.00 C 66.93 12.43 66.73 11.96 66.35 11.58 C 65.97 11.21 65.25 10.91 64.18 10.69 C 63.00 10.44 62.16 10.08 61.68 9.60 C 61.18 9.12 60.94 8.53 60.94 7.82 C 60.94 7.36 61.08 6.95 61.36 6.58 C 61.65 6.21 62.05 5.90 62.57 5.67 C 63.09 5.45 63.69 5.33 64.38 5.33 C 64.95 5.33 65.46 5.39 65.91 5.49 C 66.35 5.58 66.77 5.70 67.16 5.85 L 67.16 6.58 C 66.79 6.42 66.38 6.30 65.93 6.19 C 65.46 6.08 64.94 6.02 64.35 6.02 C 63.57 6.02 62.93 6.20 62.46 6.55 C 61.98 6.90 61.74 7.33 61.74 7.82 C 61.74 8.14 61.81 8.44 61.96 8.72 C 62.11 8.99 62.38 9.24 62.77 9.46 C 63.16 9.67 63.73 9.85 64.46 10.02 C 65.66 10.27 66.51 10.64 66.99 11.13 C 67.46 11.61 67.71 12.23 67.71 12.99 C 67.71 13.72 67.41 14.33 66.82 14.82 C 66.22 15.31 65.43 15.55 64.43 15.55 Z M 64.43 15.55 M 74.60 15.55 C 73.66 15.55 72.81 15.33 72.05 14.91 C 71.30 14.47 70.70 13.87 70.25 13.10 C 69.80 12.33 69.58 11.44 69.58 10.44 C 69.58 9.43 69.80 8.55 70.25 7.78 C 70.70 7.03 71.30 6.42 72.05 5.99 C 72.81 5.55 73.66 5.33 74.60 5.33 C 75.55 5.33 76.42 5.57 77.20 6.05 C 77.99 6.52 78.60 7.16 79.00 7.97 L 79.13 7.97 L 79.41 5.53 L 79.83 5.53 L 79.83 15.33 L 79.05 15.33 L 79.05 13.03 L 78.94 13.03 C 78.51 13.82 77.91 14.43 77.14 14.88 C 76.38 15.33 75.53 15.55 74.60 15.55 Z M 74.70 14.82 C 75.51 14.82 76.24 14.64 76.89 14.27 C 77.55 13.89 78.07 13.38 78.45 12.72 C 78.84 12.06 79.03 11.30 79.03 10.44 C 79.03 9.57 78.84 8.81 78.45 8.16 C 78.07 7.50 77.55 6.99 76.89 6.63 C 76.24 6.25 75.51 6.07 74.70 6.07 C 73.90 6.07 73.17 6.25 72.52 6.63 C 71.87 6.99 71.35 7.50 70.95 8.16 C 70.57 8.81 70.38 9.57 70.38 10.44 C 70.38 11.30 70.56 12.06 70.94 12.72 C 71.32 13.38 71.85 13.89 72.50 14.27 C 73.17 14.64 73.90 14.82 74.70 14.82 Z M 74.70 14.82 \"/><path d=\"M 4.77 40.22 C 4.77 40.09 4.79 39.93 4.82 39.73 C 4.86 39.52 4.94 39.32 5.07 39.12 C 5.20 38.93 5.41 38.81 5.71 38.78 L 0.93 38.75 C 1.13 38.80 1.34 38.90 1.55 39.06 C 1.77 39.22 1.94 39.41 2.07 39.64 C 2.22 40.10 2.48 40.61 2.83 41.18 C 3.20 41.75 3.68 42.29 4.29 42.81 C 4.89 43.32 5.62 43.75 6.49 44.09 C 7.36 44.43 8.37 44.61 9.52 44.61 C 12.18 44.63 14.18 44.14 15.55 43.14 C 16.93 42.14 17.64 40.71 17.69 38.86 C 17.73 37.71 17.55 36.76 17.14 36.00 C 16.75 35.24 16.21 34.61 15.52 34.11 C 14.84 33.61 14.08 33.18 13.24 32.84 C 12.39 32.50 11.54 32.17 10.68 31.86 C 9.81 31.54 9.01 31.18 8.27 30.79 C 7.53 30.41 6.90 29.93 6.39 29.36 C 5.88 28.77 5.57 28.04 5.46 27.15 C 5.37 26.37 5.46 25.65 5.71 24.97 C 5.96 24.29 6.43 23.74 7.11 23.33 C 7.79 22.90 8.71 22.70 9.86 22.73 C 10.51 22.75 11.12 22.96 11.69 23.36 C 12.26 23.74 12.65 24.34 12.86 25.15 C 12.87 25.25 12.89 25.41 12.93 25.64 C 12.96 25.86 12.90 26.07 12.77 26.26 C 12.64 26.45 12.35 26.56 11.88 26.58 L 16.75 26.59 C 16.52 26.54 16.29 26.43 16.05 26.25 C 15.81 26.06 15.63 25.83 15.50 25.54 C 15.07 24.57 14.35 23.80 13.32 23.25 C 12.29 22.68 10.92 22.42 9.22 22.45 C 8.01 22.45 6.93 22.69 5.96 23.17 C 5.00 23.64 4.21 24.24 3.61 24.98 C 3.01 25.71 2.64 26.48 2.52 27.29 C 2.33 28.48 2.40 29.48 2.74 30.28 C 3.07 31.07 3.59 31.73 4.29 32.25 C 4.98 32.76 5.76 33.20 6.63 33.58 C 7.50 33.95 8.39 34.31 9.29 34.64 C 10.18 34.97 11.00 35.35 11.75 35.76 C 12.50 36.18 13.11 36.70 13.57 37.31 C 14.02 37.92 14.23 38.68 14.19 39.61 C 14.17 40.39 13.97 41.15 13.60 41.89 C 13.23 42.63 12.69 43.23 11.97 43.68 C 11.26 44.13 10.37 44.35 9.30 44.33 C 8.23 44.29 7.35 44.04 6.68 43.58 C 6.00 43.10 5.50 42.54 5.19 41.92 C 4.89 41.29 4.75 40.72 4.77 40.22 Z M 4.77 40.22 M 26.11 22.48 L 17.07 22.48 C 17.33 22.48 17.56 22.62 17.76 22.89 C 17.97 23.16 18.08 23.51 18.11 23.93 L 18.11 43.18 C 18.08 43.61 17.97 43.96 17.76 44.23 C 17.56 44.50 17.33 44.64 17.07 44.64 L 22.00 44.64 C 21.72 44.64 21.47 44.49 21.26 44.20 C 21.06 43.90 20.97 43.52 20.97 43.06 L 20.97 36.36 L 26.07 36.36 C 27.78 36.34 29.17 36.04 30.25 35.45 C 31.32 34.87 32.12 34.08 32.65 33.08 C 33.18 32.08 33.45 30.97 33.45 29.76 C 33.47 28.43 33.24 27.21 32.76 26.11 C 32.29 25.00 31.52 24.12 30.45 23.47 C 29.38 22.81 27.93 22.48 26.11 22.48 Z M 21.42 22.73 L 23.68 22.73 C 24.91 22.73 25.93 22.89 26.73 23.20 C 27.54 23.50 28.19 23.90 28.67 24.40 C 29.15 24.90 29.51 25.43 29.76 26.00 C 30.01 26.56 30.18 27.11 30.26 27.65 C 30.34 28.20 30.39 28.66 30.39 29.04 C 30.39 29.43 30.39 29.68 30.39 29.79 C 30.39 30.00 30.36 30.35 30.31 30.83 C 30.27 31.31 30.15 31.84 29.95 32.43 C 29.76 33.03 29.44 33.60 29.00 34.15 C 28.55 34.70 27.92 35.15 27.11 35.53 C 26.29 35.90 25.25 36.09 23.97 36.11 L 20.97 36.11 L 20.97 24.04 C 20.97 23.76 21.00 23.51 21.09 23.28 C 21.17 23.05 21.28 22.87 21.42 22.73 Z M 21.42 22.73 M 35.88 22.48 C 35.92 22.48 35.96 22.49 36.01 22.50 C 36.06 22.51 36.11 22.52 36.16 22.54 C 36.37 22.62 36.50 22.79 36.55 23.06 C 36.61 23.32 36.58 23.65 36.48 24.04 L 30.52 43.06 C 30.38 43.52 30.15 43.90 29.85 44.20 C 29.56 44.49 29.27 44.64 28.99 44.64 L 31.71 44.64 C 31.44 44.64 31.25 44.50 31.13 44.23 C 31.02 43.96 31.02 43.61 31.13 43.18 L 33.99 34.14 C 34.06 33.84 34.29 33.68 34.66 33.68 L 39.87 33.68 C 40.06 33.68 40.22 33.73 40.34 33.81 C 40.45 33.90 40.52 34.00 40.55 34.14 L 43.40 43.18 C 43.52 43.61 43.52 43.96 43.40 44.23 C 43.28 44.50 43.09 44.64 42.80 44.64 L 47.76 44.64 C 47.48 44.64 47.18 44.49 46.88 44.20 C 46.59 43.90 46.37 43.52 46.23 43.06 L 40.27 24.04 C 40.15 23.58 40.13 23.20 40.23 22.92 C 40.33 22.63 40.53 22.48 40.84 22.48 Z M 40.20 33.01 C 40.23 33.11 40.23 33.20 40.21 33.28 C 40.20 33.36 40.10 33.42 39.91 33.43 L 34.60 33.43 C 34.43 33.42 34.34 33.36 34.32 33.28 C 34.31 33.20 34.31 33.11 34.34 33.01 L 37.16 23.93 C 37.20 23.82 37.24 23.74 37.27 23.68 C 37.29 23.72 37.31 23.76 37.32 23.81 C 37.33 23.85 37.34 23.90 37.35 23.93 Z M 40.20 33.01 M 53.19 44.64 C 55.04 44.64 56.60 44.39 57.87 43.89 C 59.14 43.39 60.17 42.72 60.95 41.89 C 61.74 41.06 62.35 40.15 62.77 39.15 C 63.18 38.15 63.46 37.16 63.59 36.17 C 63.74 35.18 63.81 34.29 63.81 33.50 C 63.81 32.77 63.73 31.93 63.58 30.98 C 63.42 30.02 63.13 29.05 62.70 28.06 C 62.27 27.07 61.66 26.15 60.87 25.31 C 60.09 24.47 59.08 23.79 57.83 23.26 C 56.58 22.74 55.04 22.48 53.22 22.48 L 47.22 22.48 C 47.48 22.48 47.71 22.62 47.91 22.89 C 48.11 23.16 48.23 23.51 48.25 23.93 L 48.25 43.18 C 48.23 43.61 48.11 43.96 47.91 44.23 C 47.71 44.50 47.48 44.64 47.22 44.64 Z M 51.56 22.73 L 51.81 22.73 C 53.44 22.75 54.78 23.00 55.86 23.48 C 56.93 23.95 57.80 24.57 58.45 25.33 C 59.12 26.09 59.61 26.90 59.94 27.78 C 60.26 28.65 60.47 29.48 60.58 30.29 C 60.69 31.10 60.75 31.79 60.75 32.37 C 60.75 32.96 60.75 33.33 60.75 33.50 C 60.75 33.65 60.74 34.00 60.72 34.58 C 60.71 35.15 60.63 35.85 60.48 36.67 C 60.35 37.48 60.10 38.33 59.73 39.20 C 59.38 40.07 58.86 40.89 58.19 41.67 C 57.51 42.44 56.63 43.08 55.56 43.58 C 54.49 44.07 53.16 44.33 51.56 44.36 C 51.43 44.23 51.32 44.06 51.23 43.84 C 51.15 43.61 51.11 43.35 51.11 43.06 L 51.11 24.04 C 51.11 23.76 51.15 23.51 51.23 23.28 C 51.32 23.05 51.43 22.87 51.56 22.73 Z M 51.56 22.73 M 68.22 22.48 C 68.26 22.48 68.30 22.49 68.35 22.50 C 68.40 22.51 68.45 22.52 68.50 22.54 C 68.71 22.62 68.84 22.79 68.89 23.06 C 68.94 23.32 68.92 23.65 68.82 24.04 L 62.86 43.06 C 62.71 43.52 62.49 43.90 62.19 44.20 C 61.90 44.49 61.61 44.64 61.33 44.64 L 64.05 44.64 C 63.78 44.64 63.59 44.50 63.47 44.23 C 63.35 43.96 63.35 43.61 63.47 43.18 L 66.33 34.14 C 66.40 33.84 66.63 33.68 67.00 33.68 L 72.21 33.68 C 72.40 33.68 72.56 33.73 72.68 33.81 C 72.79 33.90 72.86 34.00 72.89 34.14 L 75.74 43.18 C 75.86 43.61 75.86 43.96 75.74 44.23 C 75.62 44.50 75.43 44.64 75.14 44.64 L 80.10 44.64 C 79.82 44.64 79.52 44.49 79.22 44.20 C 78.93 43.90 78.71 43.52 78.57 43.06 L 72.61 24.04 C 72.49 23.58 72.47 23.20 72.57 22.92 C 72.67 22.63 72.87 22.48 73.18 22.48 Z M 72.53 33.01 C 72.57 33.11 72.57 33.20 72.55 33.28 C 72.54 33.36 72.44 33.42 72.25 33.43 L 66.94 33.43 C 66.77 33.42 66.68 33.36 66.66 33.28 C 66.65 33.20 66.65 33.11 66.68 33.01 L 69.50 23.93 C 69.54 23.82 69.58 23.74 69.61 23.68 C 69.63 23.72 69.65 23.76 69.66 23.81 C 69.67 23.85 69.68 23.90 69.69 23.93 Z M 72.53 33.01 M 84.51 44.64 C 84.23 44.64 83.98 44.50 83.78 44.22 C 83.58 43.93 83.48 43.54 83.48 43.08 L 83.48 36.39 L 87.79 36.39 C 87.86 36.42 88.07 36.68 88.42 37.18 C 88.76 37.68 89.24 38.32 89.87 39.09 C 90.49 39.86 91.26 40.67 92.17 41.50 C 93.08 42.33 94.13 43.11 95.31 43.83 C 96.48 44.54 97.80 45.09 99.26 45.50 C 100.73 45.90 102.32 46.06 104.04 45.97 C 105.80 45.86 107.34 45.55 108.67 45.03 C 110.00 44.51 111.11 43.86 112.01 43.09 C 112.91 42.32 113.59 41.49 114.06 40.61 C 114.53 39.72 114.78 38.86 114.81 38.03 C 114.53 38.99 114.03 39.82 113.31 40.53 C 112.60 41.23 111.74 41.81 110.74 42.26 C 109.74 42.71 108.66 43.05 107.48 43.28 C 106.30 43.50 105.10 43.61 103.89 43.61 C 102.34 43.63 100.92 43.46 99.60 43.09 C 98.30 42.72 97.12 42.23 96.07 41.62 C 95.03 41.02 94.11 40.38 93.32 39.70 C 92.54 39.02 91.89 38.38 91.39 37.76 C 90.87 37.14 90.51 36.63 90.29 36.25 C 91.58 36.04 92.64 35.63 93.48 35.03 C 94.31 34.42 94.93 33.65 95.34 32.75 C 95.75 31.83 95.96 30.85 95.96 29.79 C 95.97 28.44 95.74 27.22 95.28 26.12 C 94.81 25.03 94.03 24.15 92.95 23.50 C 91.87 22.84 90.43 22.51 88.62 22.51 L 79.59 22.51 C 79.85 22.51 80.08 22.65 80.28 22.90 C 80.48 23.17 80.60 23.51 80.62 23.95 L 80.62 43.18 C 80.60 43.63 80.48 43.99 80.28 44.25 C 80.08 44.51 79.85 44.64 79.59 44.64 Z M 86.20 22.76 C 87.42 22.76 88.44 22.92 89.24 23.23 C 90.05 23.54 90.69 23.93 91.17 24.43 C 91.66 24.93 92.03 25.47 92.28 26.03 C 92.53 26.59 92.69 27.15 92.78 27.68 C 92.86 28.22 92.90 28.68 92.90 29.06 C 92.90 29.43 92.90 29.68 92.90 29.79 C 92.90 30.00 92.87 30.35 92.82 30.83 C 92.78 31.31 92.66 31.84 92.46 32.43 C 92.28 33.03 91.96 33.61 91.51 34.17 C 91.06 34.72 90.43 35.18 89.62 35.56 C 88.81 35.93 87.76 36.12 86.48 36.14 L 83.48 36.14 L 83.48 24.08 C 83.48 23.77 83.52 23.51 83.60 23.29 C 83.69 23.07 83.79 22.89 83.92 22.76 Z M 106.39 22.48 C 105.08 22.48 103.86 22.73 102.73 23.22 C 101.60 23.70 100.61 24.36 99.76 25.20 C 98.92 26.04 98.25 27.02 97.76 28.14 C 97.28 29.24 97.04 30.43 97.04 31.72 C 97.04 33.00 97.28 34.20 97.76 35.31 C 98.25 36.42 98.92 37.39 99.76 38.23 C 100.61 39.08 101.60 39.74 102.73 40.22 C 103.86 40.70 105.08 40.93 106.39 40.93 C 107.66 40.93 108.86 40.70 109.99 40.22 C 111.13 39.74 112.12 39.08 112.98 38.23 C 113.84 37.39 114.51 36.42 114.99 35.31 C 115.47 34.20 115.71 33.00 115.71 31.72 C 115.71 30.43 115.47 29.24 114.99 28.14 C 114.51 27.02 113.84 26.04 112.98 25.20 C 112.12 24.36 111.13 23.70 109.99 23.22 C 108.86 22.73 107.66 22.48 106.39 22.48 Z M 106.39 22.73 C 107.62 22.73 108.69 23.14 109.59 23.95 C 110.48 24.75 111.17 25.84 111.65 27.20 C 112.14 28.56 112.39 30.06 112.39 31.72 C 112.39 33.36 112.14 34.87 111.65 36.25 C 111.17 37.61 110.48 38.70 109.59 39.51 C 108.69 40.32 107.62 40.72 106.39 40.72 C 105.46 40.72 104.60 40.49 103.81 40.03 C 103.03 39.56 102.34 38.92 101.74 38.09 C 101.16 37.27 100.71 36.31 100.39 35.22 C 100.06 34.12 99.90 32.96 99.90 31.72 C 99.90 30.48 100.06 29.32 100.39 28.23 C 100.71 27.14 101.16 26.18 101.74 25.36 C 102.34 24.54 103.03 23.90 103.81 23.43 C 104.60 22.97 105.46 22.73 106.39 22.73 Z M 106.39 22.73 \"/></svg>";
const SILENZIO = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
const MESI = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const GIORNI = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const MESI_BREVI = ['janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'];
const LINGUA = 'fr';
const ETICHETTE = {'agenda': 'agenda', 'album': 'album', 'radio': 'radio', 'idee': 'idées', 'mappa': 'carte', 'rivista': 'magazine', 'ricette': 'recettes', 'foto': 'photos', 'oggi': 'aujourd’hui', 'ieri': 'hier', 'piccolo': 'petit', 'medio': 'moyen', 'grande': 'grand', 'PIN non corretto.': 'PIN incorrect.', 'Troppi tentativi. Riprova tra 15 minuti.': 'Trop de tentatives. Réessaie dans 15 minutes.', 'Inserisci di nuovo il PIN.': 'Saisis à nouveau ton PIN.', 'Scrivi la città in cui vivi.': 'Écris la ville où tu habites.', 'Puoi modificare solo quello che hai aggiunto tu.': 'Tu ne peux modifier que ce que tu as ajouté.', 'Non trovo questo contenuto: forse è già stato eliminato.': 'Introuvable : c’est peut-être déjà supprimé.', 'File troppo grande.': 'Fichier trop volumineux.', 'File non valido.': 'Fichier non valide.', 'Foto non valida.': 'Photo non valide.', 'Messaggio non trovato.': 'Message introuvable.', 'Scheda non valida.': 'Une erreur s’est produite.', 'Azione sconosciuta.': 'Une erreur s’est produite.', 'Traduzione non riuscita.': 'La traduction a échoué.'};
function ET(x) { return (x && Object.prototype.hasOwnProperty.call(ETICHETTE, x)) ? ETICHETTE[x] : x; }
document.documentElement.lang = LINGUA;

/* ---------- memoria del telefono ---------- */
// Versione di prova (config.js con prova: true): dati e notifiche separati da quella vera.
const PROVA = !!(window.CASA && window.CASA.prova);
const PREFISSO = PROVA ? 'casaprova_' : 'casa_';
if (PROVA) document.body.classList.add('prova');
const mem = {
  get: function (k) { try { return JSON.parse(localStorage.getItem(PREFISSO + k)); } catch (e) { return null; } },
  set: function (k, v) { try { localStorage.setItem(PREFISSO + k, JSON.stringify(v)); } catch (e) {} },
  del: function (k) { try { localStorage.removeItem(PREFISSO + k); } catch (e) {} }
};
const stato = { token: mem.get('token'), io: mem.get('io'), dati: mem.get('dati'), pin: '', msg: '', occupato: false, esci: false,
  mese: null, giorno: '', bozza: null, salvo: false, erroreForm: '' };

/* ---------- piccoli aiutanti ---------- */
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function ic(n, s, w) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" width="' + (s || 24) + '" height="' + (s || 24) +
    '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.4) + '" stroke-linecap="round" stroke-linejoin="round">' + ICONE[n] + '</svg>';
}
function isoGiorno(d) {
  d = d || new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function data10(v) {
  if (!v) return '';
  const s = String(v);
  return s.length > 10 ? isoGiorno(new Date(s)) : s;
}
function daIso(s) { const p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
function pad(n) { return String(n).padStart(2, '0'); }
function giornoLungo(s) { const d = daIso(s); return GIORNI[d.getDay()] + ' ' + d.getDate(); }
function quando(v) {
  if (!v) return '';
  const d = new Date(v);
  const giorni = Math.round((daIso(isoGiorno()) - daIso(isoGiorno(d))) / 864e5);
  if (giorni <= 0) return ET('oggi');
  if (giorni === 1) return ET('ieri');
  return d.getDate() + ' ' + MESI_BREVI[d.getMonth()];
}
function leggiCompleanno(v) {
  if (!v) return null;
  const m = String(v).match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?$/);
  if (m) return { g: +m[1], m: +m[2], a: m[3] ? +m[3] : 0 };
  const d = new Date(v);
  return isNaN(d) ? null : { g: d.getDate(), m: d.getMonth() + 1, a: d.getFullYear() };
}
function persone() { return (stato.dati && stato.dati.persone) || []; }
function persona(id) { return persone().find(function (p) { return String(p.id) === String(id); }); }
function nomeDi(id) { const p = persona(id); return p ? p.nome : 'qualcuno'; }
function iniziali(nome) {
  const w = String(nome || '?').trim().split(/\s+/);
  return w.length > 1 ? (w[0][0] + w[1][0]).toUpperCase() : w[0].charAt(0).toUpperCase() + w[0].charAt(1);
}
function avatar(p, s, viaggia) {
  p = p || {};
  const f = Math.max(12, Math.round(s * 0.36));
  return '<span class="av" style="width:' + s + 'px;height:' + s + 'px;font-size:' + f + 'px" aria-hidden="true">' +
    (p.avatar ? '<img alt="" src="' + esc(urlFoto(p.avatar, Math.max(120, s * 3))) + '">' : esc(iniziali(p.nome))) + (viaggia ? '<span class="valigia">' + ic('case', 13, 2) + '</span>' : '') + '</span>';
}
function avviso(testo) {
  const a = document.getElementById('avviso');
  a.textContent = testo; a.classList.add('si');
  clearTimeout(avviso.t); avviso.t = setTimeout(function () { a.classList.remove('si'); }, testo.indexOf('[') >= 0 ? 12000 : 3500);
}

/* ---------- parlare con il portiere ---------- */
async function chiama(azione, extra) {
  const corpo = Object.assign({ azione: azione, token: stato.token }, extra || {});
  const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(corpo) });
  const j = await r.json();
  if (!j.ok && j.errore === 'accesso') { esci(j.messaggio); throw new Error('accesso'); }
  return j;
}
async function carica() {
  const r = await chiama('tutto');
  if (r.ok) {
    stato.dati = r; stato.io = r.io; mem.set('dati', r); mem.set('io', r.io);
    const l = String((r.io && r.io.lingua) || '');
    if (/^(it|en|fr)$/.test(l) && l !== LINGUA && mem.get('lingua') !== l) { mem.set('lingua', l); location.reload(); }
  }
  return r;
}
function esci(msg) {
  try { if (os) os.logout(); } catch (e) {}
  stato.token = null; stato.dati = null; stato.io = null; stato.esci = false;
  ['token', 'dati', 'io'].forEach(mem.del);
  stato.msg = msg || '';
  location.hash = '';
  disegna();
}

/* ---------- pezzi di pagina ---------- */
function testa(casa) {
  const sinistra = casa
    ? '<span class="mese">' + MESI[new Date().getMonth()] + ' ' + new Date().getFullYear() + '</span>'
    : '<a href="#home" aria-label="Retour à l’accueil" style="display:flex">' + LOGO + '</a>';
  return '<header class="testa">' + sinistra + '<span class="icone">' +
    '<a class="ibtn" href="#album" aria-label="Album">' + ic('photo', 23, 1.5) + '</a>' +
    '<a class="ibtn" href="#rivista" aria-label="Magazine">' + ic('book', 23, 1.5) + '</a>' +
    '<a class="ibtn" href="#spazio" aria-label="Ton espace">' + avatar(stato.io, 28) + '</a></span></header>';
}
function eroe() {
  return '<div class="eroe"><div class="cartiglio"><h1 style="margin:0">' + LOGO + '</h1>' +
    '<span class="citta">BRU - NAP - LON - RC</span></div></div>';
}
function banda(titolo, sotto, indietro) {
  return '<div class="banda">' + (indietro ? '<a class="ibtn" href="' + indietro + '" aria-label="Retour">' + ic('back', 26) + '</a>' : '') + '<h1>' + esc(ET(titolo)) + '</h1>' + (sotto ? '<span>' + esc(ET(sotto)) + '</span>' : '') + '</div>';
}
function menu(attivo, casa, chiudi) {
  function voce(id, icona, nome) {
    const on = id === attivo;
    return '<a href="#' + id + '" class="' + (on ? 'attivo' : '') + '"' + (on ? ' aria-current="page"' : '') + '>' +
      ic(icona, 25, on ? 1.7 : 1.4) + '<span>' + ET(nome) + '</span><span class="barra"></span></a>';
  }
  return '<div class="menu' + (casa ? ' casa' : '') + '">' + (casa ? '' : '<div class="striscia"></div>') +
    '<nav aria-label="Menu">' + voce('radio', 'mic', 'radio') + voce('agenda', 'cal', 'agenda') +
    (chiudi ? '<a href="#home" class="piu" aria-label="Fermer">' + ic('x', 30, 1.6) + '</a>'
            : '<a href="#aggiungi" class="piu" aria-label="Ajouter">' + ic('plus', 30, 1.6) + '</a>') +
    voce('idee', 'star', 'idee') + voce('mappa', 'pin', 'mappa') + '</nav></div>';
}

/* ---------- PIN ---------- */
function paginaPin() {
  let punti = '';
  for (let i = 0; i < 6; i++) punti += '<span class="' + (i < stato.pin.length ? 'pieno' : '') + '"></span>';
  let tasti = '';
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'x'].forEach(function (k) {
    if (!k) { tasti += '<span></span>'; return; }
    const dis = stato.occupato ? ' disabled' : '';
    tasti += k === 'x'
      ? '<button class="senza" data-k="x" aria-label="Effacer"' + dis + '>' + ic('back', 28) + '</button>'
      : '<button data-k="' + k + '"' + dis + '>' + k + '</button>';
  });
  return '<div class="pin"><div class="su"></div>' + eroe() + '<div class="giu">' +
    '<h1>saisis ton PIN</h1>' +
    '<div class="punti" role="img" aria-label="' + stato.pin.length + ' chiffres sur 6">' + punti + '</div>' +
    '<p class="pin-msg" role="status">' + esc(ET(stato.msg)) + '</p>' +
    '<div class="tasti">' + tasti + '</div>' +
    '<p class="pin-nota">On te le demandera seulement la première fois<br>sur ce téléphone</p></div></div>';
}
function premi(k) {
  if (stato.occupato) return;
  if (k === 'x') stato.pin = stato.pin.slice(0, -1);
  else if (stato.pin.length < 6) stato.pin += k;
  stato.msg = '';
  disegna();
  if (stato.pin.length === 6) prova();
}
async function prova() {
  stato.occupato = true; stato.msg = 'Un instant…'; disegna();
  try {
    const r = await chiama('entra', { pin: stato.pin });
    if (r.ok) {
      stato.token = r.token; stato.io = r.io;
      mem.set('token', r.token); mem.set('io', r.io);
      stato.msg = '';
      location.hash = '#home';
      avviaNotifiche();
      carica().then(disegna).catch(function () {});
    } else {
      stato.msg = r.errore || 'PIN non corretto.';
    }
  } catch (e) {
    stato.msg = 'Connexion impossible. Vérifie ta connexion et réessaie.';
  }
  stato.pin = ''; stato.occupato = false;
  disegna();
}

/* ---------- home ---------- */
const TIPI = {
  album:   { i: 'photo', t: function (x) { return x.didascalia || 'Une nouvelle photo'; }, s: 'Photo de ', h: function (x) { return '#foto-' + x.id; } },
  radio:   { i: 'mic',   t: function (x) { return x.titolo || 'Un nouveau message'; }, s: 'Message de ', h: '#radio' },
  ricette: { i: 'pot',   t: function (x) { return x.nome; }, s: 'Recette de ', h: function (x) { return '#ricetta-' + x.id; } },
  idee:    { i: 'star',  t: function (x) { return x.titolo; }, s: 'Conseil de ', h: function (x) { return '#idee-' + (CAT_IDEE[x.categoria] ? x.categoria : 'altro'); } },
  agenda:  { i: 'cal',   t: function (x) { return x.titolo; }, s: 'Dans l’agenda, de ', h: '#agenda' }
};
function novita(d) {
  const tutte = [];
  Object.keys(TIPI).forEach(function (k) {
    (d[k] || []).forEach(function (x) { if (!(k === 'agenda' && x.tipo === 'ricorrenza')) tutte.push({ k: k, x: x }); });
  });
  tutte.sort(function (a, b) { return String(b.x.creato).localeCompare(String(a.x.creato)); });
  // Tante foto caricate insieme dalla stessa persona = una riga sola.
  const unite = [];
  tutte.forEach(function (v) {
    const g = unite[unite.length - 1];
    if (g && v.k === 'album' && g.k === 'album' && String(g.x.autore) === String(v.x.autore) &&
        Math.abs(new Date(g.ultimo) - new Date(v.x.creato)) <= 30 * 60000) {
      g.n++; g.ultimo = v.x.creato;
      if (String(v.x.didascalia || '') !== String(g.x.didascalia || '')) g.misto = true;
    } else unite.push({ k: v.k, x: v.x, n: 1, ultimo: v.x.creato });
  });
  tutte.length = 0; Array.prototype.push.apply(tutte, unite);
  const ultima = edizioni()[0];
  if (ultima && meseDopo(ultima) === meseOra()) tutte.unshift({ k: 'edizione', x: { id: ultima, creato: meseOra() + '-01T08:00:00' } });
  if (!tutte.length) return '<p class="vuoto">Rien pour l’instant. Ajoute quelque chose avec le +</p>';
  return tutte.slice(0, 4).map(function (v) {
    if (v.k === 'edizione') return '<a class="voce" href="#rivista-' + v.x.id + '"><span class="t"><strong>Le numéro est sorti : ' + nomeMese(v.x.id, false) +
      '</strong><em>Le magazine de la famille</em></span><span class="q">' + ic('book', 20) + '<span>' + quando(v.x.creato) + '</span></span></a>';
    const T = TIPI[v.k];
    if (v.k === 'album' && v.n > 1) {
      const titolo = !v.misto && v.x.didascalia ? v.x.didascalia + ' · ' + v.n + ' photos' : v.n + ' nouvelles photos';
      return '<a class="voce" href="#album"><span class="t"><strong>' + esc(titolo) + '</strong><em>' +
        esc(T.s + nomeDi(v.x.autore)) + '</em></span><span class="q">' + ic(T.i, 20) + '<span>' + quando(v.x.creato) + '</span></span></a>';
    }
    return '<a class="voce" href="' + esc(typeof T.h === 'function' ? T.h(v.x) : T.h) + '"><span class="t"><strong>' + esc(T.t(v.x)) + '</strong><em>' +
      esc(T.s + nomeDi(v.x.autore)) + '</em></span><span class="q">' + ic(T.i, 20) + '<span>' + quando(v.x.creato) + '</span></span></a>';
  }).join('');
}
function eventiOggi(d) {
  const oggi = isoGiorno(), adesso = new Date(), v = [];
  persone().forEach(function (p) {
    const c = leggiCompleanno(p.compleanno);
    if (c && c.g === adesso.getDate() && c.m === adesso.getMonth() + 1) {
      v.push({ i: 'gift', t: 'Anniversaire de ' + p.nome, s: c.a ? 'fête ses ' + (adesso.getFullYear() - c.a) + ' ans' : 'souhaitez-lui un bon anniversaire !' });
    }
  });
  ricorrenzeNel(adesso.getFullYear()).forEach(function (e) {
    if (e.da === oggi) v.push({ i: 'gift', t: e.titolo, s: e.sotto || 'souhaitez-lui un bon anniversaire !' });
  });
  (d.agenda || []).forEach(function (e) {
    if (e.tipo === 'viaggio' || e.tipo === 'ricorrenza') return;
    const dal = data10(e.dal), al = data10(e.al) || dal;
    if (dal && dal <= oggi && oggi <= al) v.push({ i: 'cal', t: e.titolo, s: [TIPO_EV[e.tipo] ? TIPO_EV[e.tipo].toLowerCase() : '', e.dove].filter(Boolean).join(', ') });
  });
  if (!v.length) return '<p class="vuoto">Aucun événement aujourd’hui</p>';
  return v.map(function (x) {
    return '<a class="voce" href="#agenda"><span class="t"><strong>' + esc(x.t) + '</strong><em>' + esc(x.s) +
      '</em></span><span class="q">' + ic(x.i, 20) + '</span></a>';
  }).join('');
}
function inViaggio(d) {
  const oggi = isoGiorno(), v = [];
  (d.agenda || []).forEach(function (e) {
    if (e.tipo !== 'viaggio') return;
    const dal = data10(e.dal), al = data10(e.al) || dal;
    if (!(dal && dal <= oggi && oggi <= al)) return;
    String(e.chi || e.autore || '').split(',').forEach(function (id) {
      const p = persona(id.trim());
      if (!p) return;
      const parte = dal === oggi, torna = al === oggi;
      v.push({
        p: p, valigia: parte || torna,
        t: parte ? p.nome + ' part pour ' + e.dove : p.nome + ' est à ' + e.dove,
        s: torna ? 'rentre aujourd’hui' : 'jusqu’à ' + giornoLungo(al)
      });
    });
  });
  if (!v.length) return '<p class="vuoto">Tout le monde à la maison</p>';
  return v.map(function (x) {
    return '<div class="riga">' + avatar(x.p, 40, x.valigia) + '<span class="t"><strong>' + esc(x.t) +
      '</strong><em>' + esc(x.s) + '</em></span></div>';
  }).join('');
}
function paginaHome() {
  const d = stato.dati;
  const corpo = !d ? '<p class="vuoto">Chargement…</p>' :
    '<a class="cta" href="#rivista">' + (edizioni().length ? 'Lire le dernier numéro' : 'Le magazine de la famille') + '</a>' +
    '<section><h2 class="etichetta">Nouveautés</h2>' + novita(d) + '</section>' +
    '<section><h2 class="etichetta">Événements du jour</h2>' + eventiOggi(d) + '</section>' +
    '<section><h2 class="etichetta">En voyage</h2>' + inViaggio(d) + '</section>';
  return testa(true) + eroe() + '<main>' + corpo + '</main>' + menu('', true);
}

/* ---------- le altre pagine (per ora) ---------- */
const PROSSIME = {};
function paginaProssima(id) {
  const p = PROSSIME[id];
  return testa(false) + banda(p[0], p[1]) +
    '<main><p class="vuoto">Cette partie arrive bientôt. On construit l’app petit à petit.</p></main>' + menu(id, false);
}
const ZOOM = { piccolo: 0.92, medio: 1, grande: 1.15 };
function applicaTesto() {
  const t = mem.get('testo') || 'medio';
  document.documentElement.style.setProperty('--zoom', ZOOM[t] || 1);
}
function riduciQuadrato(file, lato) {
  return new Promise(function (ok, no) {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = function () {
      const m = Math.min(img.naturalWidth, img.naturalHeight), c = document.createElement('canvas');
      c.width = c.height = lato;
      c.getContext('2d').drawImage(img, (img.naturalWidth - m) / 2, (img.naturalHeight - m) / 2, m, m, 0, 0, lato, lato);
      URL.revokeObjectURL(url);
      ok(c.toDataURL('image/jpeg', 0.85).split(',')[1]);
    };
    img.onerror = function () { URL.revokeObjectURL(url); no(new Error('foto')); };
    img.src = url;
  });
}
function paginaSpazio() {
  const io = stato.io || {}, testo = mem.get('testo') || 'medio';
  if (!stato.bozza || stato.bozza._f !== 'spazio') stato.bozza = { _f: 'spazio', citta: String(io.citta || '') };
  const segTesto = ['piccolo', 'medio', 'grande'].map(function (k, i) {
    return '<button data-testo="' + k + '" aria-pressed="' + (testo === k) + '" aria-label="Texte ' + ET(k) + '" style="font:400 ' + [14, 18, 23][i] + 'px var(--serif)">A</button>';
  }).join('');
  return testa(false) + banda('ton espace') + '<main>' +
    '<div class="profilo"><label class="cambia" for="f-avatar">' + avatar(io, 84) + (stato.salvo ? 'envoi…' : 'changer de photo') + '</label>' +
    '<input class="nascosto" id="f-avatar" type="file" accept="image/*"><h2>' + esc(io.nome) + '</h2></div>' +
    '<div class="salva-riga">' + campo('citta', 'Où tu habites', 'text', stato.bozza.citta, 'Par exemple : Londres') +
    '<button class="secondario" data-azione="salva-citta">Enregistrer</button></div>' +
    '<em style="margin-top:-10px;font:italic 400 13px/1.4 var(--serif);color:var(--grafite)">Quand tu n’es pas en voyage, la carte te montre ici.</em>' +
    '<div class="campo"><span class="dida">Taille du texte</span><div class="seg" role="group" aria-label="Taille du texte">' + segTesto + '</div></div>' +
    '<div class="campo"><span class="dida">Langue</span><div class="seg lingue" role="group" aria-label="Langue">' +
    [['it', 'Italiano'], ['en', 'English'], ['fr', 'Français']].map(function (l) {
      return '<button data-lingua="' + l[0] + '" lang="' + l[0] + '" aria-pressed="' + (LINGUA === l[0]) + '">' + l[1] + '</button>';
    }).join('') + '</div></div>' +
    (stato.erroreForm ? '<p class="errore" role="alert">' + esc(stato.erroreForm) + '</p>' : '') +
    sezioneNotifiche() +
    '<section><h2 class="etichetta">La famille</h2><a class="voce" href="#famiglia"><span class="t"><strong>Qui utilise l’app</strong><em>' +
    persone().length + ' personnes</em></span><span class="q">' + ic('next', 20) + '</span></a></section>' +
    '<button class="secondario" data-azione="esci">' + (stato.esci ? 'Touche à nouveau pour te déconnecter' : 'Se déconnecter de ce téléphone') + '</button>' +
    '</main>' + menu('', false);
}
function paginaFamiglia() {
  const io = stato.io || {};
  const lista = persone().slice().sort(function (a, b) { return String(a.nome).localeCompare(String(b.nome), 'it'); }).map(function (p) {
    const nota = p.ruolo === 'admin' ? 'gère l’app' : p.usa_app === 'genitori' ? 'avec les parents' : '';
    return '<div class="ev">' + avatar(p, 40) + '<span class="t"><strong>' + esc(p.nome) + '</strong><em>' + esc(p.citta || '') + '</em></span>' +
      '<span class="durata">' + esc(nota) + '</span></div>';
  }).join('');
  return testa(false) + banda('la famille', persone().length + ' personnes', '#spazio') + '<main>' + lista +
    (io.ruolo === 'admin' ? '<div class="nota">' + ic('book', 24) + '<span>Pour ajouter une personne ou changer un PIN, utilise le menu <b>Casa Spadaro</b> dans la feuille Google.</span></div>' : '') +
    '</main>' + menu('', false);
}
async function salvaProfilo(dati, messaggio) {
  stato.salvo = true; stato.erroreForm = ''; disegna();
  try {
    const r = await chiama('profilo', dati);
    if (!r.ok) throw erroreDelPortiere(r.errore);
    await carica();
    stato.salvo = false; stato.bozza = null; disegna(); avviso(messaggio);
  } catch (e) {
    stato.salvo = false;
    if (e.message !== 'accesso') { stato.erroreForm = erroreDaMostrare(e, 'Impossible d’enregistrer. Vérifie ta connexion et réessaie.'); disegna(); }
  }
}
async function cambiaAvatar(file) {
  stato.salvo = true; stato.erroreForm = ''; disegna();
  try {
    const up = await chiama('carica', { cartella: 'avatar', tipo: 'image/jpeg', base64: await riduciQuadrato(file, 400) });
    if (!up.ok) throw erroreDelPortiere(up.errore);
    stato.salvo = false;
    await salvaProfilo({ avatar: up.file }, 'Photo mise à jour');
  } catch (e) {
    stato.salvo = false;
    if (e.message !== 'accesso') { stato.erroreForm = erroreDaMostrare(e, 'Impossible d’envoyer la photo. Réessaie.'); disegna(); }
  }
}


/* ---------- modificare ed eliminare ---------- */
function puoCambiare(x) {
  const io = stato.io || {};
  return io.ruolo === 'admin' || (x && String(x.autore) === String(io.id));
}
function matita(href, cosa) { return '<a class="matita" href="' + esc(href) + '" aria-label="Modifier ' + esc(cosa || '') + '">' + ic('edit', 20) + '</a>'; }
function bottoneElimina(scheda, id, poi) {
  return '<button class="secondario rosso" data-elimina="' + scheda + '" data-id="' + esc(id) + '" data-poi="' + esc(poi) + '">' +
    (stato.conferma === String(id) ? 'Touche à nouveau pour supprimer' : 'Supprimer') + '</button>';
}
function erroreDaMostrare(e, generico) { return e && e.dalPortiere ? ET(e.message) : generico; }
function erroreDelPortiere(msg) { const e = new Error(msg || 'errore'); e.dalPortiere = !!msg; return e; }
async function elimina(scheda, id, poi) {
  if (stato.conferma !== id) { stato.conferma = id; disegna(); return; }
  stato.conferma = ''; stato.salvo = true; stato.erroreForm = ''; disegna();
  try {
    const r = await chiama('elimina', { scheda: scheda, id: id });
    if (!r.ok) throw erroreDelPortiere(r.errore);
    await carica();
    stato.bozza = null; stato.salvo = false;
    location.hash = poi; disegna(); avviso('Supprimé');
  } catch (e) {
    stato.salvo = false;
    if (e.message !== 'accesso') { stato.erroreForm = erroreDaMostrare(e, 'Impossible de supprimer. Vérifie ta connexion et réessaie.'); disegna(); }
  }
}
function trova(scheda, id) { return ((stato.dati && stato.dati[scheda]) || []).find(function (x) { return String(x.id) === String(id); }); }
function nonTuo(titolo, indietro) {
  return testa(false) + banda(titolo, '', indietro) + '<main><p class="vuoto">Tu ne peux modifier que ce que tu as ajouté.</p></main>' + menu('', false);
}

/* ---------- agenda ---------- */
const TIPO_EV = { viaggio: 'Voyage', appuntamento: 'Rendez-vous', altro: 'Autre', ricorrenza: 'Anniversaire' };
function eventiAgenda() {
  return ((stato.dati && stato.dati.agenda) || []).map(function (e) {
    const dal = data10(e.dal);
    if (!dal) return null;
    const al = data10(e.al) || dal;
    const grezzo = String(e.dal);
    const ora = grezzo.charAt(10) === 'T' && grezzo.slice(-1) !== 'Z' ? grezzo.slice(11, 16) : '';
    const chi = String(e.chi || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
    const tipo = TIPO_EV[e.tipo] ? e.tipo : 'altro';
    return { id: e.id, autore: e.autore, tipo: tipo, da: dal, a: al < dal ? dal : al, ora: ora, dove: e.dove || '', chi: chi,
      titolo: e.titolo || (tipo === 'viaggio' ? 'Voyage à ' + e.dove : 'Événement') };
  }).filter(function (e) { return e && e.tipo !== 'ricorrenza'; });
}
// Compleanni e anniversari aggiunti in agenda: tornano ogni anno nello stesso giorno.
function ricorrenzeNel(anno) {
  return ((stato.dati && stato.dati.agenda) || []).filter(function (e) { return e.tipo === 'ricorrenza' && data10(e.dal); }).map(function (e) {
    const d = data10(e.dal), inizio = +d.slice(0, 4), g = anno + d.slice(4), n = anno - inizio;
    const chi = String(e.chi || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean).map(nomeDi).join(', ');
    return { id: e.id, autore: e.autore, tipo: 'ricorrenza', da: g, a: g, titolo: e.titolo || 'Événement',
      sotto: [chi, n > 0 ? (n === 1 ? '1 an' : n + ' ans') : ''].filter(Boolean).join(' · ') };
  });
}
function compleanniNel(anno) {
  return persone().map(function (p) {
    const c = leggiCompleanno(p.compleanno);
    if (!c) return null;
    const g = anno + '-' + pad(c.m) + '-' + pad(c.g);
    return { tipo: 'compleanno', da: g, a: g, titolo: 'Anniversaire de ' + p.nome, sotto: c.a ? 'fête ses ' + (anno - c.a) + ' ans' : '' };
  }).filter(Boolean).concat(ricorrenzeNel(anno));
}
function breveData(iso) { const d = daIso(iso); return d.getDate() + ' ' + MESI_BREVI[d.getMonth()]; }
function periodo(e) {
  if (e.a === e.da) return '';
  const d1 = daIso(e.da), d2 = daIso(e.a);
  return d1.getMonth() === d2.getMonth()
    ? 'du ' + d1.getDate() + ' au ' + d2.getDate() + ' ' + MESI[d2.getMonth()]
    : 'du ' + breveData(e.da) + ' au ' + breveData(e.a);
}
function segno(tipo) { return '<i class="' + (tipo === 'viaggio' ? 'via' : (tipo === 'compleanno' || tipo === 'ricorrenza') ? 'com' : 'app') + '"></i>'; }
function rigaEvento(e, giorno) {
  const quale = giorno || (e.da < isoGiorno() ? isoGiorno() : e.da);
  const d = daIso(quale);
  let sotto = e.sotto || '';
  if (e.tipo === 'viaggio') sotto = [e.chi.map(nomeDi).join(', '), periodo(e)].filter(Boolean).join(', ');
  else if (e.tipo !== 'compleanno' && e.tipo !== 'ricorrenza') sotto = [e.ora ? 'à ' + e.ora : '', e.dove, periodo(e)].filter(Boolean).join(', ');
  return '<div class="ev"><span class="gn">' + d.getDate() + '<small>' + MESI_BREVI[d.getMonth()] + '</small></span>' +
    '<span class="t"><strong>' + esc(e.titolo) + '</strong><em>' + esc(sotto || TIPO_EV[e.tipo] || 'Anniversaire') + '</em></span>' +
    '<span class="segni" style="width:18px;justify-content:center">' + segno(e.tipo) + '</span>' +
    (e.id && puoCambiare(e) ? '<a class="matita" href="#modifica-evento-' + esc(e.id) + '" aria-label="Modifier ' + esc(e.titolo) + '">' + ic('edit', 20) + '</a>' : '') + '</div>';
}
function calendario(a, m, ev, comp) {
  let h = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'].map(function (x) { return '<span class="gs">' + x + '</span>'; }).join('');
  const vuoti = (new Date(a, m, 1).getDay() + 6) % 7, giorni = new Date(a, m + 1, 0).getDate(), oggi = isoGiorno();
  for (let i = 0; i < vuoti; i++) h += '<span></span>';
  for (let g = 1; g <= giorni; g++) {
    const iso = a + '-' + pad(m + 1) + '-' + pad(g);
    const qui = ev.filter(function (e) { return e.da <= iso && iso <= e.a; });
    const via = qui.some(function (e) { return e.tipo === 'viaggio'; });
    const app = qui.some(function (e) { return e.tipo !== 'viaggio'; });
    const com = comp.some(function (c) { return c.da === iso; });
    const nota = (com ? ', anniversaire' : '') + (via ? ', voyage' : '') + (app ? ', rendez-vous' : '');
    h += '<button class="giorno' + (iso === oggi ? ' oggi' : '') + (iso === stato.giorno ? ' scelto' : '') + '" data-giorno="' + iso +
      '" aria-label="' + g + ' ' + MESI[m] + nota + '"><span class="n' + (com ? ' com' : '') + '">' + g + '</span><span class="segni">' +
      (via ? '<i class="via"></i>' : '') + (app ? '<i class="app"></i>' : '') + '</span></button>';
  }
  return '<div class="cal">' + h + '</div>';
}
function paginaAgenda() {
  const adesso = new Date();
  if (!stato.mese) stato.mese = { a: adesso.getFullYear(), m: adesso.getMonth() };
  const a = stato.mese.a, m = stato.mese.m, ev = eventiAgenda(), oggi = isoGiorno();
  let lista;
  if (stato.giorno) {
    const g = stato.giorno;
    const qui = compleanniNel(+g.slice(0, 4)).filter(function (c) { return c.da === g; })
      .concat(ev.filter(function (e) { return e.da <= g && g <= e.a; }));
    const d = daIso(g);
    lista = '<section><h2 class="etichetta">' + GIORNI[d.getDay()] + ' ' + d.getDate() + ' ' + MESI[d.getMonth()] + '</h2>' +
      (qui.length ? qui.map(function (e) { return rigaEvento(e, g); }).join('') : '<p class="vuoto">Rien de prévu</p>') + '</section>';
  } else {
    const limite = isoGiorno(new Date(adesso.getFullYear(), adesso.getMonth(), adesso.getDate() + 90));
    const prossimi = ev.filter(function (e) { return e.a >= oggi; })
      .concat(compleanniNel(adesso.getFullYear()), compleanniNel(adesso.getFullYear() + 1))
      .filter(function (e) { return e.a >= oggi && ((e.tipo !== 'compleanno' && e.tipo !== 'ricorrenza') || e.da <= limite); })
      .sort(function (x, y) { return (x.da < oggi ? oggi : x.da).localeCompare(y.da < oggi ? oggi : y.da); })
      .slice(0, 6);
    lista = '<section><h2 class="etichetta">À venir</h2>' +
      (prossimi.length ? prossimi.map(function (e) { return rigaEvento(e); }).join('') : '<p class="vuoto">Rien de prévu pour l’instant</p>') + '</section>';
  }
  return testa(false) + banda('agenda', 'aujourd’hui, ' + giornoLungo(oggi)) + '<main>' +
    '<div class="mesi"><button class="ibtn" data-mese="-1" aria-label="Mois précédent">' + ic('back', 24) + '</button>' +
    '<h2>' + MESI[m].charAt(0).toUpperCase() + MESI[m].slice(1) + ' ' + a + '</h2>' +
    '<button class="ibtn" data-mese="1" aria-label="Mois suivant">' + ic('next', 24) + '</button></div>' +
    calendario(a, m, ev, compleanniNel(a)) +
    '<div class="legenda"><span><i class="app"></i>rendez-vous</span><span><i class="com"></i>anniversaires</span><span><i class="via"></i>voyages</span></div>' +
    lista + '<a class="cta" href="#nuovo-evento">Ajouter un événement</a></main>' + menu('agenda', false);
}

/* ---------- cosa aggiungi ---------- */
function paginaAggiungi() {
  function carta(icona, titolo, sotto, href) {
    const dentro = ic(icona, 42, 1.1) + '<span><strong>' + titolo + '</strong><em>' + (href ? sotto : 'bientôt') + '</em></span>';
    return href ? '<a class="carta" href="' + href + '">' + dentro + '</a>' : '<div class="carta presto" aria-disabled="true">' + dentro + '</div>';
  }
  return testa(false) + '<main class="blu"><h1>que veux-tu ajouter ?</h1><div class="carte">' +
    carta('book', 'Article', 'pour le magazine du mois', '#nuovo-articolo') + carta('photo', 'Photo', 'pour l’album', '#nuove-foto') +
    carta('mic', 'Message', 'pour la radio', '#nuovo-messaggio') + carta('cal', 'Événement', 'voyages, rendez-vous, anniversaires', '#nuovo-evento') +
    carta('star', 'Conseil', 'à lire, à voir', '#nuovo-consiglio') + carta('pot', 'Recette', 'de famille', '#nuova-ricetta') +
    '</div></main>' + menu('', false, true);
}

/* ---------- nuovo evento ---------- */
function nuovaBozza() {
  return { _f: 'evento', tipo: 'viaggio', titolo: '', dove: '', dal: stato.giorno || isoGiorno(), al: '', ora: '', chi: stato.io ? [String(stato.io.id)] : [] };
}
function campo(nome, etichetta, tipo, valore, segnaposto) {
  return '<div class="campo"><label for="f-' + nome + '">' + etichetta + '</label><input id="f-' + nome + '" name="' + nome +
    '" type="' + tipo + '" value="' + esc(valore) + '"' + (segnaposto ? ' placeholder="' + esc(segnaposto) + '"' : '') + '></div>';
}
function paginaModificaEvento(id) {
  const e = trova('agenda', id);
  if (!e) return testa(false) + banda('modifier l’événement', '', '#agenda') + '<main><p class="vuoto">Événement introuvable.</p></main>' + menu('agenda', false);
  if (!puoCambiare(e)) return nonTuo('modifier l’événement', '#agenda');
  if (!stato.bozza || stato.bozza._id !== String(id)) {
    const dal = String(e.dal || ''), t = dal.charAt(10) === 'T' && dal.slice(-1) !== 'Z';
    stato.bozza = { _f: 'evento', _id: String(id), tipo: TIPO_EV[e.tipo] ? e.tipo : 'altro', titolo: String(e.titolo || ''), dove: String(e.dove || ''),
      dal: data10(e.dal), al: data10(e.al), ora: t ? dal.slice(11, 16) : '',
      chi: String(e.chi || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean) };
  }
  return paginaNuovoEvento();
}
function paginaNuovoEvento() {
  if (!stato.bozza || stato.bozza._f !== 'evento') stato.bozza = nuovaBozza();
  const b = stato.bozza;
  const seg = Object.keys(TIPO_EV).map(function (k) {
    return '<button data-tipo="' + k + '" aria-pressed="' + (b.tipo === k) + '">' + TIPO_EV[k].toLowerCase() + '</button>';
  }).join('');
  const scelte = persone().map(function (p) {
    const on = b.chi.indexOf(String(p.id)) >= 0;
    return '<button data-chi="' + esc(p.id) + '" aria-pressed="' + on + '">' + avatar(p, 42) + '<span>' + esc(String(p.nome).split(' ').pop()) + '</span></button>';
  }).join('');
  const viaggio = b.tipo === 'viaggio', ric = b.tipo === 'ricorrenza';
  const date = ric ? campo('dal', 'Jour', 'date', b.dal) : b.tipo === 'appuntamento'
    ? '<div class="due">' + campo('dal', 'Jour', 'date', b.dal) + campo('ora', 'Heure (s’il y en a une)', 'time', b.ora) + '</div>'
    : '<div class="due">' + campo('dal', viaggio ? 'Départ' : 'Du', 'date', b.dal) + campo('al', viaggio ? 'Retour' : 'Au (si ça dure plusieurs jours)', 'date', b.al) + '</div>';
  return testa(false) + banda(b._id ? 'modifier l’événement' : 'nouvel événement', '', b._id ? '#agenda' : '#aggiungi') + '<main>' +
    '<div class="seg tipi" role="group" aria-label="Type d’événement">' + seg + '</div>' +
    (viaggio ? campo('dove', 'Où va-t-on', 'text', b.dove, 'Une ville, par exemple Naples') : '') +
    campo('titolo', viaggio ? 'Titre (facultatif)' : 'Titre', 'text', b.titolo, viaggio ? 'Par exemple : Noël à la maison' : ric ? 'Par exemple : anniversaire de mariage' : 'Par exemple : appel vidéo en famille') +
    (viaggio || ric ? '' : campo('dove', 'Où (si besoin)', 'text', b.dove, '')) + date +
    (ric ? '<div class="nota">' + ic('gift', 24) + '<span>Il revient chaque année le même jour. Avec la bonne année, on compte aussi les années.</span></div>' : '') +
    '<div class="campo"><span class="dida">' + (viaggio ? 'Qui part' : ric ? 'Qui fête (facultatif)' : 'Qui vient (facultatif)') + '</span><div class="scelte">' + scelte + '</div></div>' +
    (viaggio ? '<div class="nota">' + ic('pin', 24) + '<span>Pendant le voyage, la carte montre les voyageurs dans cette ville.</span></div>' : '') +
    (stato.erroreForm ? '<p class="errore" role="alert">' + esc(stato.erroreForm) + '</p>' : '') +
    '<button class="cta" data-azione="salva-evento"' + (stato.salvo ? ' disabled>Enregistrement…' : '>' + (b._id ? 'Enregistrer les modifications' : 'Ajouter à l’agenda')) + '</button>' +
    (b._id ? bottoneElimina('Agenda', b._id, '#agenda') : '') + '</main>' + menu('agenda', false);
}
async function salvaEvento() {
  const b = stato.bozza, viaggio = b.tipo === 'viaggio';
  const dove = b.dove.trim(), titolo = b.titolo.trim();
  let errore = '';
  if (viaggio && !dove) errore = 'Écris où vous allez.';
  else if (!viaggio && !titolo) errore = 'Écris un titre.';
  else if (!b.dal) errore = 'Choisis le jour.';
  else if (b.tipo !== 'appuntamento' && b.tipo !== 'ricorrenza' && b.al && b.al < b.dal) errore = 'La date de fin est avant la date de début.';
  else if (viaggio && !b.chi.length) errore = 'Choisis qui part.';
  stato.erroreForm = errore;
  if (errore) { disegna(); return; }
  const dati = {
    tipo: b.tipo, titolo: titolo || 'Voyage à ' + dove, dove: dove,
    dal: b.tipo === 'appuntamento' && b.ora ? b.dal + 'T' + b.ora : b.dal,
    al: b.tipo === 'appuntamento' || b.tipo === 'ricorrenza' ? '' : b.al, chi: b.chi.join(',')
  };
  stato.salvo = true; disegna();
  try {
    const r = b._id ? await chiama('modifica', { scheda: 'Agenda', id: b._id, dati: dati }) : await chiama('aggiungi', { scheda: 'Agenda', dati: dati });
    if (!r.ok) throw erroreDelPortiere(r.errore);
    await carica();
    const d = daIso(b.dal);
    stato.bozza = null; stato.salvo = false; stato.giorno = ''; stato.mese = { a: d.getFullYear(), m: d.getMonth() };
    location.hash = '#agenda';
    disegna();
    avviso(b._id ? 'Modifications enregistrées' : 'Ajouté à l’agenda');
  } catch (e) {
    stato.salvo = false;
    if (e.message !== 'accesso') { stato.erroreForm = erroreDaMostrare(e, 'Impossible d’enregistrer. Vérifie ta connexion et réessaie.'); disegna(); }
  }
}



/* ---------- idee e ricette ---------- */
const CAT_IDEE = { letture: 'Lectures', vedere: 'À voir', altro: 'Autre' };
const PORTATE = { antipasti: 'Entrées et accompagnements', primi: 'Premiers plats', secondi: 'Plats principaux', dolci: 'Desserts' };
function linkSicuro(u) {
  u = String(u || '').trim();
  if (!u) return '';
  if (/^www\./i.test(u)) u = 'https://' + u;
  return /^https?:\/\//i.test(u) ? u : '';
}
function schede(attiva) {
  return '<div class="schede">' + [['letture', 'Lectures', '#idee-letture'], ['vedere', 'À voir', '#idee-vedere'],
    ['ricette', 'Recettes', '#ricette'], ['altro', 'Autre', '#idee-altro']].map(function (x) {
    return '<a href="' + x[2] + '" class="' + (x[0] === attiva ? 'attivo' : '') + '"' + (x[0] === attiva ? ' aria-current="page"' : '') + '>' + x[1] + '</a>';
  }).join('') + '</div>';
}
function piuNuovi(a, b) { return String(b.creato).localeCompare(String(a.creato)); }
function paginaIdee(cat) {
  const tutte = ((stato.dati && stato.dati.idee) || []).filter(function (x) {
    return (CAT_IDEE[x.categoria] ? x.categoria : 'altro') === cat;
  }).sort(piuNuovi);
  const lista = tutte.map(function (x) {
    const link = linkSicuro(x.link);
    return '<article class="idea"><span class="cat">' + CAT_IDEE[cat] + '<span style="display:flex;align-items:center;margin:-8px -10px -8px 0">' +
      (puoCambiare(x) ? matita('#modifica-consiglio-' + x.id, x.titolo) : '') +
      (link ? '<a class="ibtn" style="width:40px;height:40px;color:var(--blu)" href="' + esc(link) +
        '" target="_blank" rel="noopener" aria-label="Ouvrir le lien">' + ic('next', 20) + '</a>' : '') + '</span></span>' +
      '<h3>' + esc(tr('i' + x.id, 0, x.titolo)) + '</h3>' + (x.di_chi ? '<span class="di">' + esc(x.di_chi) + '</span>' : '') +
      '<p>' + esc(tr('i' + x.id, 1, x.perche)) + (x.perche ? ' ' : '') + '<em>' + esc(nomeDi(x.autore)) + '</em></p>' +
      bottoneTraduci('i' + x.id, [x.titolo, x.perche]) + '</article>';
  }).join('');
  return testa(false) + banda('idee', 'conseils de famille') + '<main>' + schede(cat) +
    (lista || '<p class="vuoto">Pas encore de conseil ici. Ajoutes-en un avec le +</p>') +
    '<a class="cta" href="#nuovo-consiglio">Ajouter un conseil</a></main>' + menu('idee', false);
}
function paginaRicette() {
  const tutte = ((stato.dati && stato.dati.ricette) || []).slice().sort(function (a, b) { return String(a.nome).localeCompare(String(b.nome), 'it'); });
  const gruppi = Object.keys(PORTATE).concat(['']).map(function (k) {
    const qui = tutte.filter(function (x) { return k ? x.portata === k : !PORTATE[x.portata]; });
    if (!qui.length) return '';
    return '<section><h2 class="etichetta">' + (k ? PORTATE[k] : 'Autres recettes') + '</h2>' + qui.map(function (x) {
      return '<a class="voce" href="#ricetta-' + esc(x.id) + '"><span class="t"><strong>' + esc(x.nome) + '</strong><em>Recette de ' +
        esc(nomeDi(x.autore)) + '</em></span><span class="q"><span>' + esc(x.tempo) + '</span></span></a>';
    }).join('') + '</section>';
  }).join('');
  return testa(false) + banda('idee', 'recettes de famille') + '<main>' + schede('ricette') +
    (gruppi || '<p class="vuoto">Pas encore de recette. Ajoute la première avec le +</p>') +
    '<a class="cta" href="#nuova-ricetta">Ajouter une recette</a></main>' + menu('idee', false);
}
function righeDi(testo) { return String(testo || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean); }
function paginaRicetta(id) {
  const x = ((stato.dati && stato.dati.ricette) || []).find(function (q) { return String(q.id) === id; });
  if (!x) return testa(false) + banda('ricette', '', '#ricette') + '<main><p class="vuoto">Recette introuvable.</p></main>' + menu('idee', false);
  const info = [['Pour', x.persone ? x.persone + ' personnes' : ''], ['Temps', x.tempo], ['Plat', PORTATE[x.portata] ? PORTATE[x.portata].split(' ')[0] : '']]
    .filter(function (q) { return q[1]; }).map(function (q) { return '<span>' + q[0] + '<strong>' + esc(q[1]) + '</strong></span>'; }).join('');
  const k = 'r' + x.id, ingr = righeDi(tr(k, 1, x.ingredienti)), passi = righeDi(tr(k, 2, x.preparazione));
  return testa(false) + banda('ricette', PORTATE[x.portata] ? PORTATE[x.portata].toLowerCase() : '', '#ricette') + '<main>' +
    '<h2 class="titolone">' + esc(tr(k, 0, x.nome)) + '</h2>' +
    '<span class="riga">' + avatar(persona(x.autore), 32) + '<em style="font:italic 400 14px var(--serif);color:var(--grafite)">Recette de ' + esc(nomeDi(x.autore)) + '</em></span>' +
    bottoneTraduci(k, [x.nome, x.ingredienti, x.preparazione]) +
    (info ? '<div class="info">' + info + '</div>' : '') +
    (ingr.length ? '<section><h2 class="etichetta">Ingrédients</h2><ul class="ingr">' + ingr.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul></section>' : '') +
    (passi.length ? '<section><h2 class="etichetta">Préparation</h2><ol class="passi">' + passi.map(function (q, i) { return '<li><b>' + (i + 1) + '</b><span>' + esc(q) + '</span></li>'; }).join('') + '</ol></section>' : '') +
    (puoCambiare(x) ? '<a class="secondario" href="#modifica-ricetta-' + esc(x.id) + '">Modifier la recette</a>' : '') +
    '</main>' + menu('idee', false);
}
function areaTesto(nome, etichetta, valore, segnaposto, alto) {
  return '<div class="campo"><label for="f-' + nome + '">' + etichetta + '</label><textarea id="f-' + nome + '" name="' + nome +
    '" style="height:' + alto + 'px" placeholder="' + esc(segnaposto || '') + '">' + esc(valore) + '</textarea></div>';
}
function bottoneSalva(azione, testo) {
  return (stato.erroreForm ? '<p class="errore" role="alert">' + esc(stato.erroreForm) + '</p>' : '') +
    '<button class="cta" data-azione="' + azione + '"' + (stato.salvo ? ' disabled>Enregistrement…' : '>' + testo) + '</button>';
}
function paginaNuovoConsiglio() {
  if (!stato.bozza || stato.bozza._f !== 'consiglio') {
    const da = (location.hash.match(/^#nuovo-consiglio/) && stato.ultimaCat) || 'letture';
    stato.bozza = { _f: 'consiglio', categoria: da, titolo: '', di_chi: '', link: '', perche: '' };
  }
  const b = stato.bozza;
  const seg = Object.keys(CAT_IDEE).map(function (k) {
    return '<button data-campo="categoria" data-valore="' + k + '" aria-pressed="' + (b.categoria === k) + '">' + CAT_IDEE[k].toLowerCase() + '</button>';
  }).join('');
  return testa(false) + banda(b._id ? 'modifier le conseil' : 'nouveau conseil', '', b._id ? '#idee-' + b.categoria : '#aggiungi') + '<main>' +
    '<div class="campo"><span class="dida">Catégorie</span><div class="seg" role="group" aria-label="Catégorie">' + seg + '</div></div>' +
    campo('titolo', 'Titre', 'text', b.titolo, 'Par exemple : Les Mots de la tribu') +
    campo('di_chi', 'De qui (facultatif)', 'text', b.di_chi, 'Auteur, réalisateur, chaîne…') +
    campo('link', 'Lien (s’il y en a un)', 'url', b.link, 'Colle le lien ici') +
    areaTesto('perche', 'Pourquoi ça nous plaira', b.perche, 'Deux lignes pour convaincre les autres', 100) +
    bottoneSalva('salva-consiglio', b._id ? 'Enregistrer les modifications' : 'Ajouter aux idées') + (b._id ? bottoneElimina('Idee', b._id, '#idee-' + b.categoria) : '') + '</main>' + menu('idee', false);
}
function paginaNuovaRicetta() {
  if (!stato.bozza || stato.bozza._f !== 'ricetta') stato.bozza = { _f: 'ricetta', nome: '', portata: 'primi', persone: '', tempo: '', ingredienti: '', preparazione: '' };
  const b = stato.bozza;
  const port = Object.keys(PORTATE).map(function (k) {
    return '<button data-campo="portata" data-valore="' + k + '" aria-pressed="' + (b.portata === k) + '">' + PORTATE[k].toLowerCase() + '</button>';
  }).join('');
  return testa(false) + banda(b._id ? 'modifier la recette' : 'nouvelle recette', '', b._id ? '#ricetta-' + b._id : '#aggiungi') + '<main>' +
    campo('nome', 'Nom de la recette', 'text', b.nome, 'Par exemple : Pasta e patate') +
    '<div class="campo"><span class="dida">Plat</span><div class="griglia2" role="group" aria-label="Plat">' + port + '</div></div>' +
    '<div class="due">' + campo('persone', 'Pour combien de personnes', 'text', b.persone, '4') + campo('tempo', 'Temps', 'text', b.tempo, '45 min') + '</div>' +
    areaTesto('ingredienti', 'Ingrédients, un par ligne', b.ingredienti, '500 g de pommes de terre\n300 g de pâtes mélangées', 140) +
    areaTesto('preparazione', 'Préparation, une étape par ligne', b.preparazione, 'Coupe les pommes de terre en dés.\nFais-les cuire doucement avec le soffritto.', 170) +
    bottoneSalva('salva-ricetta', b._id ? 'Enregistrer les modifications' : 'Ajouter aux recettes') + (b._id ? bottoneElimina('Ricette', b._id, '#ricette') : '') + '</main>' + menu('idee', false);
}
async function salvaCome(scheda, dati, poi, messaggio) {
  const id = stato.bozza && stato.bozza._id;
  stato.salvo = true; stato.erroreForm = ''; disegna();
  try {
    const r = id ? await chiama('modifica', { scheda: scheda, id: id, dati: dati }) : await chiama('aggiungi', { scheda: scheda, dati: dati });
    if (!r.ok) throw erroreDelPortiere(r.errore);
    if (id) { r.id = id; messaggio = 'Modifications enregistrées'; }
    await carica();
    stato.bozza = null; stato.salvo = false;
    location.hash = typeof poi === 'function' ? poi(r) : poi;
    disegna();
    avviso(messaggio);
  } catch (e) {
    stato.salvo = false;
    if (e.message !== 'accesso') { stato.erroreForm = erroreDaMostrare(e, 'Impossible d’enregistrer. Vérifie ta connexion et réessaie.'); disegna(); }
  }
}
function paginaModificaConsiglio(id) {
  const x = trova('idee', id);
  if (!x) return testa(false) + banda('modifier le conseil', '', '#idee') + '<main><p class="vuoto">Conseil introuvable.</p></main>' + menu('idee', false);
  if (!puoCambiare(x)) return nonTuo('modifier le conseil', '#idee');
  if (!stato.bozza || stato.bozza._id !== String(id))
    stato.bozza = { _f: 'consiglio', _id: String(id), categoria: CAT_IDEE[x.categoria] ? x.categoria : 'altro', titolo: String(x.titolo || ''),
      di_chi: String(x.di_chi || ''), link: String(x.link || ''), perche: String(x.perche || '') };
  return paginaNuovoConsiglio();
}
function paginaModificaRicetta(id) {
  const x = trova('ricette', id);
  if (!x) return testa(false) + banda('modifier la recette', '', '#ricette') + '<main><p class="vuoto">Recette introuvable.</p></main>' + menu('idee', false);
  if (!puoCambiare(x)) return nonTuo('modifier la recette', '#ricette');
  if (!stato.bozza || stato.bozza._id !== String(id))
    stato.bozza = { _f: 'ricetta', _id: String(id), nome: String(x.nome || ''), portata: PORTATE[x.portata] ? x.portata : 'primi',
      persone: String(x.persone || ''), tempo: String(x.tempo || ''), ingredienti: String(x.ingredienti || ''), preparazione: String(x.preparazione || '') };
  return paginaNuovaRicetta();
}
function salvaConsiglio() {
  const b = stato.bozza;
  stato.erroreForm = !b.titolo.trim() ? 'Écris un titre.' : (b.link.trim() && !linkSicuro(b.link)) ? 'Il link deve iniziare con https://' : '';
  if (stato.erroreForm) { disegna(); return; }
  salvaCome('Idee', { categoria: b.categoria, titolo: b.titolo.trim(), di_chi: b.di_chi.trim(), link: linkSicuro(b.link), perche: b.perche.trim() },
    '#idee-' + b.categoria, 'Ajouté aux idées');
}
function salvaRicetta() {
  const b = stato.bozza;
  stato.erroreForm = !b.nome.trim() ? 'Écris le nom de la recette.' : '';
  if (stato.erroreForm) { disegna(); return; }
  salvaCome('Ricette', { nome: b.nome.trim(), portata: b.portata, persone: b.persone.trim(), tempo: b.tempo.trim(),
    ingredienti: b.ingredienti.trim(), preparazione: b.preparazione.trim() },
    function (r) { return '#ricetta-' + r.id; }, 'Recette ajoutée');
}


/* ---------- file ---------- */
function blobInBase64(blob) {
  return new Promise(function (ok, no) {
    const fr = new FileReader();
    fr.onload = function () { ok(String(fr.result).split(',')[1]); };
    fr.onerror = function () { no(new Error('lettura')); };
    fr.readAsDataURL(blob);
  });
}
function riduciFoto(file) {
  return new Promise(function (ok, no) {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = function () {
      const s = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      ok(c.toDataURL('image/jpeg', 0.82).split(',')[1]);
    };
    img.onerror = function () { URL.revokeObjectURL(url); no(new Error('foto')); };
    img.src = url;
  });
}
function urlFoto(id, larga) { return 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w' + (larga || 800); }

/* ---------- album ---------- */
function fotoAlbum() {
  return ((stato.dati && stato.dati.album) || []).filter(function (x) { return x.file; }).map(function (x) {
    return Object.assign({}, x, { giorno: data10(x.data) || data10(x.creato) });
  }).sort(function (a, b) { return (b.giorno + b.creato).localeCompare(a.giorno + a.creato); });
}
function paginaAlbum() {
  const tutte = fotoAlbum(), mesi = [];
  tutte.forEach(function (x) {
    const k = x.giorno.slice(0, 7);
    if (!mesi.length || mesi[mesi.length - 1].k !== k) mesi.push({ k: k, foto: [] });
    mesi[mesi.length - 1].foto.push(x);
  });
  const corpo = mesi.map(function (m) {
    const d = daIso(m.k + '-01');
    return '<section><h2 class="etichetta">' + MESI[d.getMonth()].charAt(0).toUpperCase() + MESI[d.getMonth()].slice(1) + ' ' + d.getFullYear() +
      '</h2><div class="griglia-foto">' + m.foto.map(function (x) {
        return '<a href="#foto-' + esc(x.id) + '" aria-label="' + esc(x.didascalia || 'Photo') + '"><img loading="lazy" alt="" src="' + esc(urlFoto(x.file, 500)) + '"></a>';
      }).join('') + '</div></section>';
  }).join('');
  return testa(false) + banda('album', tutte.length ? tutte.length + ' photos' : 'foto') + '<main>' +
    (corpo || '<p class="vuoto">Pas encore de photo. Ajoute les premières !</p>') +
    '<a class="cta" href="#nuove-foto">Ajouter des photos</a></main>' + menu('', false);
}
function paginaFoto(id) {
  const tutte = fotoAlbum(), i = tutte.findIndex(function (x) { return String(x.id) === id; });
  if (i < 0) return testa(false) + banda('album', '', '#album') + '<main><p class="vuoto">Photo introuvable.</p></main>' + menu('', false);
  const x = tutte[i], prima = tutte[i - 1], dopo = tutte[i + 1], d = daIso(x.giorno);
  return testa(false) + banda('album', d.getDate() + ' ' + MESI[d.getMonth()] + ' ' + d.getFullYear(), '#album') +
    '<main style="padding-top:0;gap:14px"><img class="foto-grande" style="margin:0 -24px;width:calc(100% + 48px);max-width:none" alt="' + esc(x.didascalia || 'Photo') + '" src="' + esc(urlFoto(x.file, 1600)) + '">' +
    '<div class="riga">' + avatar(persona(x.autore), 40) + '<span class="t"><strong>' + esc(x.didascalia ? tr('f' + x.id, 0, x.didascalia) : 'Une photo') + '</strong><em>' + esc(nomeDi(x.autore)) + '</em></span>' +
    (puoCambiare(x) ? matita('#modifica-foto-' + x.id, 'la photo') : '') + '</div>' + bottoneTraduci('f' + x.id, [x.didascalia]) +
    '<div style="display:flex;justify-content:space-between;margin:0 -12px">' +
    (prima ? '<a class="ibtn" style="color:var(--blu)" href="#foto-' + esc(prima.id) + '" aria-label="Photo plus récente">' + ic('back', 26) + '</a>' : '<span></span>') +
    (dopo ? '<a class="ibtn" style="color:var(--blu)" href="#foto-' + esc(dopo.id) + '" aria-label="Photo précédente">' + ic('next', 26) + '</a>' : '<span></span>') +
    '</div></main>' + menu('', false);
}
function paginaNuoveFoto() {
  if (!stato.bozza || stato.bozza._f !== 'foto') stato.bozza = { _f: 'foto', file: [], didascalia: '', data: isoGiorno(), rivista: true };
  const b = stato.bozza;
  const anteprime = b.file.map(function (f) { return '<span><img alt="" src="' + f.url + '"></span>'; }).join('');
  return testa(false) + banda('foto', '', '#aggiungi') + '<main>' +
    (anteprime ? '<div class="anteprime">' + anteprime + '</div>' : '') +
    '<label class="scegli" for="f-file">' + ic('plus', 22) + (b.file.length ? 'Ajouter d’autres photos' : 'Choisir les photos') + '</label>' +
    '<input class="nascosto" id="f-file" type="file" accept="image/*" multiple>' +
    campo('didascalia', 'Légende (facultatif)', 'text', b.didascalia, 'Par exemple : les petits à la plage') +
    campo('data', 'Quand', 'date', b.data) +
    '<label class="spunta"><input type="checkbox" data-spunta="rivista"' + (b.rivista ? ' checked' : '') + '>Les mettre aussi dans le magazine du mois</label>' +
    bottoneSalva('salva-foto', b.file.length > 1 ? 'Ajouter ' + b.file.length + ' photos à l’album' : 'Ajouter à l’album') +
    '</main>' + menu('', false);
}
function paginaModificaFoto(id) {
  const x = trova('album', id);
  if (!x) return testa(false) + banda('modifier la photo', '', '#album') + '<main><p class="vuoto">Photo introuvable.</p></main>' + menu('', false);
  if (!puoCambiare(x)) return nonTuo('modifier la photo', '#foto-' + id);
  if (!stato.bozza || stato.bozza._id !== String(id))
    stato.bozza = { _f: 'modfoto', _id: String(id), didascalia: String(x.didascalia || ''), data: data10(x.data) || data10(x.creato), rivista: !!x.in_rivista };
  const b = stato.bozza;
  return testa(false) + banda('modifier la photo', '', '#foto-' + id) + '<main>' +
    '<img class="foto-grande" style="max-height:240px" alt="" src="' + esc(urlFoto(x.file, 800)) + '">' +
    campo('didascalia', 'Légende', 'text', b.didascalia, '') + campo('data', 'Quand', 'date', b.data) +
    '<label class="spunta"><input type="checkbox" data-spunta="rivista"' + (b.rivista ? ' checked' : '') + '>La mettre aussi dans le magazine du mois</label>' +
    bottoneSalva('salva-modfoto', 'Enregistrer les modifications') + bottoneElimina('Album', id, '#album') + '</main>' + menu('', false);
}
async function salvaFoto() {
  const b = stato.bozza;
  if (!b.file.length) { stato.erroreForm = 'Choisis au moins une photo.'; disegna(); return; }
  stato.salvo = true; stato.erroreForm = '';
  try {
    for (let i = 0; i < b.file.length; i++) {
      if (b.file[i].fatto) continue;
      avviso('J’envoie la photo ' + (i + 1) + ' sur ' + b.file.length + '…'); disegna();
      const base64 = await riduciFoto(b.file[i].f);
      const up = await chiama('carica', { cartella: 'foto', tipo: 'image/jpeg', base64: base64 });
      if (!up.ok) throw new Error(up.errore || 'carica');
      const r = await chiama('aggiungi', { scheda: 'Album', dati: { file: up.file, didascalia: b.didascalia.trim(), data: b.data, in_rivista: b.rivista ? 'sì' : '' } });
      if (!r.ok) throw new Error(r.errore || 'aggiungi');
      b.file[i].fatto = true;
    }
    await carica();
    b.file.forEach(function (f) { URL.revokeObjectURL(f.url); });
    stato.bozza = null; stato.salvo = false;
    location.hash = '#album'; disegna(); avviso('Photos ajoutées à l’album');
  } catch (e) {
    stato.salvo = false;
    if (e.message !== 'accesso') {
      stato.erroreForm = 'Impossible d’envoyer toutes les photos. Touche à nouveau : je reprends là où je me suis arrêté.';
      disegna();
    }
  }
}

/* ---------- radio ---------- */
const lettore = new Audio();
lettore.setAttribute('playsinline', '');
let contestoAudio = null, sorgente = null, sbloccato = false;
const memAudio = {};
function sblocca() {
  if (sbloccato) return;
  sbloccato = true;
  lettore.src = SILENZIO; lettore.play().catch(function () {});
  try { contestoAudio = new (window.AudioContext || window.webkitAudioContext)(); contestoAudio.resume(); } catch (e) {}
}
function mmss(sec) { sec = Math.max(0, Math.round(sec || 0)); return Math.floor(sec / 60) + ':' + pad(sec % 60); }
function messaggi() { return ((stato.dati && stato.dati.radio) || []).filter(function (x) { return x.file; }).slice().sort(piuNuovi); }
function onda(id, n) {
  let h = 0; String(id).split('').forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) >>> 0; });
  let out = '';
  for (let i = 0; i < n; i++) { h = (h * 1103515245 + 12345) >>> 0; out += '<i style="height:' + (10 + (h % 52)) + 'px"></i>'; }
  return out;
}
function fermaAudio() {
  lettore.pause();
  if (sorgente) { try { sorgente.stop(); } catch (e) {} sorgente = null; }
  stato.suona = ''; stato.caricoAudio = '';
}
async function suona(id, blobLocale) {
  if (stato.suona === id) { fermaAudio(); disegna(); return; }
  fermaAudio(); stato.suona = id; stato.caricoAudio = blobLocale ? '' : id; disegna();
  try {
    let a = blobLocale ? { blob: blobLocale } : memAudio[id];
    if (!a) {
      const r = await chiama('ascolta', { id: id });
      if (!r.ok) throw new Error(r.errore || 'ascolta');
      const bin = atob(r.base64), byte = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) byte[i] = bin.charCodeAt(i);
      a = memAudio[id] = { blob: new Blob([byte], { type: r.tipo }) };
    }
    if (stato.suona !== id) return;
    stato.caricoAudio = ''; disegna();
    if (!a.url) a.url = URL.createObjectURL(a.blob);
    lettore.onended = function () { if (stato.suona === id) { stato.suona = ''; disegna(); } };
    lettore.ontimeupdate = function () { const t = document.getElementById('tempo-' + id); if (t) t.textContent = mmss(lettore.currentTime); };
    lettore.src = a.url;
    try { await lettore.play(); }
    catch (e) {
      const buf = await contestoAudio.decodeAudioData(await a.blob.arrayBuffer());
      sorgente = contestoAudio.createBufferSource(); sorgente.buffer = buf; sorgente.connect(contestoAudio.destination);
      sorgente.onended = function () { if (stato.suona === id) { stato.suona = ''; disegna(); } };
      sorgente.start();
    }
  } catch (e) {
    fermaAudio(); disegna();
    if (e.message !== 'accesso') { console.error('ascolto', e); avviso('Impossible d’écouter ce message.' + ' [' + String((e && (e.name + ': ' + e.message)) || e).slice(0, 120) + ']'); }
  }
}
function tastoPlay(x, grande) {
  const on = stato.suona === String(x.id), carico = stato.caricoAudio === String(x.id);
  return '<button class="' + (grande ? 'tondo' : 'tasto-play') + '" data-suona="' + esc(x.id) + '" aria-label="' + (on ? 'Pause' : 'Écouter ' + esc(x.titolo)) + '">' +
    (carico ? '<span style="font:400 12px var(--sans)">…</span>' : on ? ic('pause', grande ? 28 : 24, 2) : '<svg aria-hidden="true" viewBox="0 0 24 24" width="' + (grande ? 28 : 24) + '" height="' + (grande ? 28 : 24) + '"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>') + '</button>';
}
function paginaRadio() {
  const tutti = messaggi();
  let corpo;
  if (!tutti.length) corpo = '<p class="vuoto">Pas encore de message. Enregistre le premier !</p>';
  else {
    const p = tutti[0];
    corpo = '<section style="gap:14px"><div class="riga">' + avatar(persona(p.autore), 46) + '<span class="t"><strong style="font-size:18px">' + esc(p.titolo || 'Un message') +
      '</strong><em>' + esc(nomeDi(p.autore)) + ', ' + quando(p.creato) + '</em></span>' + (puoCambiare(p) ? matita('#modifica-messaggio-' + p.id, p.titolo) : '') + '</div>' +
      '<div class="onda' + (stato.suona === String(p.id) ? ' su' : '') + '" aria-hidden="true">' + onda(p.id, 52) + '</div>' +
      '<div class="lettore"><span id="tempo-' + esc(p.id) + '">0:00</span>' + tastoPlay(p, true) + '<span>' + esc(p.durata || '') + '</span></div></section>' +
      (tutti.length > 1 ? '<section><h2 class="etichetta">Autres messages</h2>' + tutti.slice(1).map(function (x) {
        return '<div class="ev">' + avatar(persona(x.autore), 38) + '<span class="t"><strong>' + esc(x.titolo || 'Un message') + '</strong><em>' +
          esc(nomeDi(x.autore)) + ', ' + quando(x.creato) + '</em></span><span class="durata" id="tempo-' + esc(x.id) + '">' + esc(x.durata || '') + '</span>' + tastoPlay(x, false) +
          (puoCambiare(x) ? matita('#modifica-messaggio-' + x.id, x.titolo) : '') + '</div>';
      }).join('') + '</section>' : '');
  }
  return testa(false) + banda('radio', tutti.length ? tutti.length + (tutti.length === 1 ? ' message' : ' messages') : 'messages vocaux') + '<main>' + corpo +
    '<a class="cta" href="#nuovo-messaggio" style="gap:11px">' + ic('mic', 22) + 'Enregistrer un message</a></main>' + menu('radio', false);
}

function paginaModificaMessaggio(id) {
  const x = trova('radio', id);
  if (!x) return testa(false) + banda('modifier le message', '', '#radio') + '<main><p class="vuoto">Message introuvable.</p></main>' + menu('radio', false);
  if (!puoCambiare(x)) return nonTuo('modifier le message', '#radio');
  if (!stato.bozza || stato.bozza._id !== String(id)) stato.bozza = { _f: 'modmsg', _id: String(id), titolo: String(x.titolo || '') };
  return testa(false) + banda('modifier le message', '', '#radio') + '<main>' + campo('titolo', 'Titre', 'text', stato.bozza.titolo, '') +
    bottoneSalva('salva-modmsg', 'Enregistrer les modifications') + bottoneElimina('Radio', id, '#radio') + '</main>' + menu('radio', false);
}

/* ---------- registrare ---------- */
let registratore = null, flusso = null, pezzi = [], orologio = null;
// Su Android registro il suono "grezzo" e lo salvo in WAV, che si sente su tutti i telefoni.
let grezzo = null;
function wavDa(campioni, hzOrig) {
  const hz = 16000, passo = hzOrig / hz, n = Math.max(1, Math.floor(campioni.length / passo));
  const dv = new DataView(new ArrayBuffer(44 + n * 2));
  function testo(o, t) { for (let i = 0; i < t.length; i++) dv.setUint8(o + i, t.charCodeAt(i)); }
  testo(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); testo(8, 'WAVE'); testo(12, 'fmt ');
  dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, hz, true);
  dv.setUint32(28, hz * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); testo(36, 'data'); dv.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) {
    const a = Math.floor(i * passo), z = Math.max(a + 1, Math.floor((i + 1) * passo));
    let somma = 0; for (let j = a; j < z && j < campioni.length; j++) somma += campioni[j];
    const v = Math.max(-1, Math.min(1, somma / (z - a)));
    dv.setInt16(44 + i * 2, v < 0 ? v * 0x8000 : v * 0x7FFF, true);
  }
  return new Blob([dv.buffer], { type: 'audio/wav' });
}
function avviaGrezzo(b) {
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctx = new AC(), src = ctx.createMediaStreamSource(flusso), proc = ctx.createScriptProcessor(4096, 1, 1);
  const blocchi = [];
  proc.onaudioprocess = function (e) { blocchi.push(new Float32Array(e.inputBuffer.getChannelData(0))); };
  src.connect(proc); proc.connect(ctx.destination);
  function chiudi() { try { proc.disconnect(); src.disconnect(); } catch (e) {} }
  grezzo = {
    annulla: function () { chiudi(); try { ctx.close(); } catch (e) {} },
    ferma: function () {
      chiudi();
      let tot = 0; blocchi.forEach(function (x) { tot += x.length; });
      const tutto = new Float32Array(tot); let o = 0;
      blocchi.forEach(function (x) { tutto.set(x, o); o += x.length; });
      const hz = ctx.sampleRate; try { ctx.close(); } catch (e) {}
      grezzo = null;
      b.blob = wavDa(tutto, hz); b.durata = (Date.now() - b.inizio) / 1000; b.fase = 'fatto';
      rilasciaMicrofono(); disegna();
    }
  };
}
function tipoAudio() {
  if (!window.MediaRecorder) return null;
  return ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(function (t) {
    try { return MediaRecorder.isTypeSupported(t); } catch (e) { return false; }
  }) || '';
}
function rilasciaMicrofono() {
  clearInterval(orologio);
  if (registratore && registratore.state !== 'inactive') { registratore.onstop = null; try { registratore.stop(); } catch (e) {} }
  if (grezzo) { const g = grezzo; grezzo = null; g.annulla(); }
  if (flusso) flusso.getTracks().forEach(function (t) { t.stop(); });
  registratore = null; flusso = null;
}
async function iniziaRegistrazione() {
  const b = stato.bozza, tipo = tipoAudio();
  if (tipo === null) { stato.erroreForm = 'Ce téléphone ne permet pas d’enregistrer depuis l’app.'; disegna(); return; }
  try {
    flusso = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (e) {
    stato.erroreForm = 'Per registrare, permetti all’app di usare il microfono (nelle impostazioni del telefono).'; disegna(); return;
  }
  pezzi = [];
  if (!soloApple() && (window.AudioContext || window.webkitAudioContext)) {
    try {
      avviaGrezzo(b);
      b.inizio = Date.now(); b.fase = 'registro'; stato.erroreForm = '';
      orologio = setInterval(function () {
        const sec = (Date.now() - b.inizio) / 1000, t = document.getElementById('cronometro');
        if (t) t.textContent = mmss(sec);
        if (sec >= 180 && grezzo) grezzo.ferma();
      }, 250);
      disegna(); return;
    } catch (e) { grezzo = null; }
  }
  registratore = tipo ? new MediaRecorder(flusso, { mimeType: tipo, audioBitsPerSecond: 64000 }) : new MediaRecorder(flusso);
  registratore.ondataavailable = function (e) { if (e.data && e.data.size) pezzi.push(e.data); };
  registratore.onstop = function () {
    b.blob = new Blob(pezzi, { type: (registratore && registratore.mimeType) || tipo || 'audio/mp4' });
    b.durata = (Date.now() - b.inizio) / 1000; b.fase = 'fatto';
    rilasciaMicrofono(); disegna();
  };
  b.inizio = Date.now(); b.fase = 'registro'; stato.erroreForm = '';
  registratore.start(1000);
  orologio = setInterval(function () {
    const sec = (Date.now() - b.inizio) / 1000, t = document.getElementById('cronometro');
    if (t) t.textContent = mmss(sec);
    if (sec >= 180 && registratore) registratore.stop();
  }, 250);
  disegna();
}
function paginaNuovoMessaggio() {
  if (!stato.bozza || stato.bozza._f !== 'messaggio') stato.bozza = { _f: 'messaggio', fase: 'pronto', titolo: '', blob: null, durata: 0 };
  const b = stato.bozza;
  let centro;
  if (b.fase === 'registro') centro = '<span class="tempo" id="cronometro">' + mmss((Date.now() - b.inizio) / 1000) + '</span>' +
    '<button class="tondo grande" data-azione="ferma-reg" aria-label="Arrêter l’enregistrement"><span class="quadro"></span></button><em>Sto registrando. Tocca per fermare (massimo 3 minuti).</em>';
  else if (b.fase === 'fatto') centro = '<span class="tempo">' + mmss(b.durata) + '</span>' +
    '<div style="display:flex;gap:12px;width:100%"><button class="secondario" style="flex:1" data-azione="riascolta">' + (stato.suona === 'bozza' ? 'Arrêter' : 'Réécouter') +
    '</button><button class="secondario" style="flex:1" data-azione="ricomincia">Recommencer</button></div>';
  else centro = '<span class="tempo">0:00</span><button class="tondo grande" data-azione="registra" aria-label="Commencer l’enregistrement">' + ic('mic', 38, 1.5) +
    '</button><em>Touche le micro pour commencer</em>';
  return testa(false) + banda('nouveau message', '', '#aggiungi') + '<main>' + '<div class="registra">' + centro + '</div>' +
    campo('titolo', 'Titre', 'text', b.titolo, 'Par exemple : bonjour à tous') +
    (b.fase === 'fatto' ? bottoneSalva('salva-messaggio', 'Publier à la radio') : (stato.erroreForm ? '<p class="errore" role="alert">' + esc(stato.erroreForm) + '</p>' : '')) +
    '</main>' + menu('radio', false);
}
// Le registrazioni di Android (formato Opus) non si sentono su iPhone:
// prima di pubblicarle le trasformo in WAV, che si sente su tutti i telefoni.
function soloApple() { return /Apple/.test(navigator.vendor || ''); }
async function audioPerTutti(blob) {
  const tipo = String(blob.type || '');
  if (/mp4a|aac|wav/i.test(tipo) || (soloApple() && !/opus|webm/i.test(tipo))) return blob;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    const buf = await ctx.decodeAudioData(await blob.arrayBuffer());
    try { ctx.close(); } catch (e) {}
    const hz = 16000, n = Math.max(1, Math.ceil(buf.duration * hz));
    const off = new OfflineAudioContext(1, n, hz);
    const src = off.createBufferSource(); src.buffer = buf; src.connect(off.destination); src.start();
    const pcm = (await off.startRendering()).getChannelData(0);
    const dv = new DataView(new ArrayBuffer(44 + pcm.length * 2));
    function testo(o, t) { for (let i = 0; i < t.length; i++) dv.setUint8(o + i, t.charCodeAt(i)); }
    testo(0, 'RIFF'); dv.setUint32(4, 36 + pcm.length * 2, true); testo(8, 'WAVE'); testo(12, 'fmt ');
    dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, hz, true);
    dv.setUint32(28, hz * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); testo(36, 'data'); dv.setUint32(40, pcm.length * 2, true);
    for (let i = 0; i < pcm.length; i++) { const v = Math.max(-1, Math.min(1, pcm[i])); dv.setInt16(44 + i * 2, v < 0 ? v * 0x8000 : v * 0x7FFF, true); }
    return new Blob([dv.buffer], { type: 'audio/wav' });
  } catch (e) { return blob; }
}
async function salvaMessaggio() {
  const b = stato.bozza;
  if (!b.blob) return;
  stato.salvo = true; stato.erroreForm = ''; disegna();
  try {
    const audio = await audioPerTutti(b.blob);
    const up = await chiama('carica', { cartella: 'audio', tipo: audio.type || 'audio/mp4', base64: await blobInBase64(audio) });
    if (!up.ok) throw new Error(up.errore || 'carica');
    const r = await chiama('aggiungi', { scheda: 'Radio', dati: { titolo: b.titolo.trim() || 'Un message', file: up.file, durata: mmss(b.durata) } });
    if (!r.ok) throw new Error(r.errore || 'aggiungi');
    memAudio[r.id] = { blob: audio };
    await carica();
    stato.bozza = null; stato.salvo = false;
    location.hash = '#radio'; disegna(); avviso('Message publié à la radio');
  } catch (e) {
    stato.salvo = false;
    if (e.message !== 'accesso') { stato.erroreForm = 'Impossible de publier. Vérifie ta connexion et réessaie.'; disegna(); }
  }
}


/* ---------- rivista ---------- */
function meseOra() { return isoGiorno().slice(0, 7); }
function nomeMese(numero, conAnno) {
  const p = String(numero).split('-').map(Number);
  return MESI[p[1] - 1] + (conAnno === false ? '' : ' ' + p[0]);
}
function meseDopo(numero) {
  const p = String(numero).split('-').map(Number), d = new Date(p[0], p[1], 1);
  return d.getFullYear() + '-' + pad(d.getMonth() + 1);
}
function articoli() { return ((stato.dati && stato.dati.rivista) || []).map(function (a) { return Object.assign({}, a, { numero: String(a.numero).slice(0, 7) }); }); }
function fotoDelMese(numero) {
  return fotoAlbum().filter(function (x) { return x.in_rivista && x.giorno.slice(0, 7) === numero; }).reverse();
}
function edizioni() {
  const ora = meseOra(), n = {};
  articoli().forEach(function (a) { if (a.numero < ora) n[a.numero] = 1; });
  fotoAlbum().forEach(function (x) { if (x.in_rivista && x.giorno.slice(0, 7) < ora) n[x.giorno.slice(0, 7)] = 1; });
  return Object.keys(n).sort().reverse();
}
function fotoDi(a) { return String(a.foto || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); }
function estratto(t, n) { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n).replace(/\s\S*$/, '') + '…' : t; }
function autoreArticolo(a) { return 'de ' + nomeDi(a.autore); }
function pezzo(a, tipo) {
  const f = fotoDi(a)[0];
  const img = f && tipo !== 'blu' ? '<img loading="lazy" alt="" style="height:' + (tipo === 'grande' ? 210 : 120) + 'px" src="' + esc(urlFoto(f, tipo === 'grande' ? 1000 : 500)) + '">' : '';
  const testo = !f || tipo === 'blu' ? '<p>' + esc(estratto(a.testo, tipo === 'blu' ? 140 : 90)) + '</p>' : '';
  return '<a class="pezzo ' + tipo + '" href="#articolo-' + esc(a.id) + '">' + img + '<h3>' + esc(a.titolo) + '</h3>' + testo +
    '<em>' + esc(autoreArticolo(a)) + (fotoDi(a).length > 1 ? ', avec ' + fotoDi(a).length + ' photos' : '') + '</em></a>';
}
function impagina(lista) {
  if (!lista.length) return '';
  const ordinati = lista.slice().sort(function (x, y) { return fotoDi(y).length - fotoDi(x).length || String(x.creato).localeCompare(String(y.creato)); });
  let h = pezzo(ordinati[0], 'grande'), resto = ordinati.slice(1), giro = 0;
  while (resto.length) {
    if (giro % 2 === 1 || resto.length === 1) {
      const i = Math.max(0, resto.findIndex(function (a) { return !fotoDi(a).length; }));
      h += resto.length === 1 && fotoDi(resto[0]).length ? '<div class="colonne" style="grid-template-columns:1fr">' + pezzo(resto[0], '') + '</div>' : pezzo(resto[i], 'blu');
      resto.splice(resto.length === 1 ? 0 : i, 1);
    } else {
      h += '<div class="colonne">' + pezzo(resto[0], '') + '<i></i>' + pezzo(resto[1], '') + '</div>';
      resto.splice(0, 2);
    }
    giro++;
  }
  return h;
}
function boxProssimo() {
  const ora = meseOra();
  return '<div class="prossimo"><span class="t"><strong>Le numéro de ' + nomeMese(ora, false) + ' est en préparation</strong><em>' +
    (stato.dati && stato.dati.inPreparazione ? stato.dati.inPreparazione + (stato.dati.inPreparazione === 1 ? ' article, ' : ' articles, ') : '') +
    'sort le 1er ' + nomeMese(meseDopo(ora), false) + '</em></span><a href="#nuovo-articolo">Écrire</a></div>';
}
function mieiInPreparazione() {
  const ora = meseOra(), io = stato.io || {};
  const miei = articoli().filter(function (a) { return a.numero >= ora && String(a.autore) === String(io.id); });
  if (!miei.length) return '';
  return '<section><h2 class="etichetta">Tes articles pour ' + nomeMese(ora, false) + '</h2>' + miei.map(function (a) {
    return '<a class="voce" href="#articolo-' + esc(a.id) + '"><span class="t"><strong>' + esc(a.titolo) + '</strong><em>visible par toi seul(e) jusqu’au 1er ' +
      nomeMese(meseDopo(ora), false) + '</em></span></a>';
  }).join('') + '</section>';
}
function paginaRivista(numero) {
  const tutte = edizioni();
  if (!numero || tutte.indexOf(numero) < 0) numero = tutte[0];
  if (!numero) {
    return testa(false) + banda('rivista', 'de famille') + '<main>' +
      '<h2 class="titolone" style="font-size:30px">Le premier numéro sort le 1er ' + nomeMese(meseDopo(meseOra()), false) + '</h2>' +
      '<p class="vuoto">Chaque mois, on rassemble ici les articles et les photos de tous. Le numéro sort le premier jour du mois suivant : d’ici là, c’est une surprise.</p>' +
      boxProssimo() + mieiInPreparazione() + '</main>' + menu('', false);
  }
  const i = tutte.indexOf(numero), qui = articoli().filter(function (a) { return a.numero === numero; }), foto = fotoDelMese(numero);
  const titolo = nomeMese(numero);
  return testa(false) + banda('rivista', qui.length + (qui.length === 1 ? ' article' : ' articles')) + '<main>' +
    '<div class="edizione">' + (tutte[i + 1] ? '<a class="ibtn" href="#rivista-' + tutte[i + 1] + '" aria-label="Numéro précédent">' + ic('back', 24) + '</a>' : '<span class="ibtn"></span>') +
    '<h2>' + titolo.charAt(0).toUpperCase() + titolo.slice(1) + '</h2>' +
    (tutte[i - 1] ? '<a class="ibtn" href="#rivista-' + tutte[i - 1] + '" aria-label="Numéro suivant">' + ic('next', 24) + '</a>' : '<span class="ibtn"></span>') + '</div>' +
    impagina(qui) +
    (foto.length ? '<section><h2 class="etichetta">Les photos du mois</h2><div class="griglia-foto">' + foto.map(function (x) {
      return '<a href="#foto-' + esc(x.id) + '" aria-label="' + esc(x.didascalia || 'Photo') + '"><img loading="lazy" alt="" src="' + esc(urlFoto(x.file, 500)) + '"></a>';
    }).join('') + '</div></section>' : '') +
    boxProssimo() + mieiInPreparazione() + '</main>' + menu('', false);
}
function paragrafi(t) {
  return String(t || '').split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean)
    .map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('');
}
function paginaArticolo(id) {
  const a = articoli().find(function (x) { return String(x.id) === id; });
  if (!a) return testa(false) + banda('rivista', '', '#rivista') + '<main><p class="vuoto">Article introuvable.</p></main>' + menu('', false);
  const f = fotoDi(a), bozza = a.numero >= meseOra();
  return testa(false) + banda('rivista', nomeMese(a.numero), bozza ? '#rivista' : '#rivista-' + a.numero) + '<main>' +
    (bozza ? '<div class="nota">' + ic('book', 24) + '<span>Il sortira dans le numéro de ' + nomeMese(a.numero, false) + ', le 1er ' + nomeMese(meseDopo(a.numero), false) + '. D’ici là, toi seul(e) peux le voir.</span></div>' : '') +
    '<h2 class="titolone">' + esc(tr('a' + a.id, 0, a.titolo)) + '</h2>' +
    '<div class="riga">' + avatar(persona(a.autore), 32) + '<em style="flex:1;font:italic 400 14px var(--serif);color:var(--grafite)">' + esc(autoreArticolo(a)) + '</em>' +
    (puoCambiare(a) ? matita('#modifica-articolo-' + a.id, a.titolo) : '') + '</div>' + bottoneTraduci('a' + a.id, [a.titolo, a.testo]) +
    (f[0] ? '<img class="foto-grande" alt="" src="' + esc(urlFoto(f[0], 1400)) + '">' : '') +
    '<div class="testo-articolo">' + paragrafi(tr('a' + a.id, 1, a.testo)) + '</div>' +
    (f.length > 1 ? '<div class="griglia-foto" style="grid-template-columns:repeat(2,minmax(0,1fr))">' + f.slice(1).map(function (x) {
      return '<span style="display:block;aspect-ratio:1;overflow:hidden"><img loading="lazy" alt="" style="width:100%;height:100%;object-fit:cover" src="' + esc(urlFoto(x, 700)) + '"></span>';
    }).join('') + '</div>' : '') +
    '</main>' + menu('', false);
}
function paginaNuovoArticolo() {
  if (!stato.bozza || stato.bozza._f !== 'articolo') stato.bozza = { _f: 'articolo', titolo: '', testo: '', esistenti: [], file: [] };
  const b = stato.bozza, numero = b.numero || meseOra();
  const vecchie = b.esistenti.map(function (id) {
    return '<span class="foto-togli"><img alt="" src="' + esc(urlFoto(id, 300)) + '"><button data-togli="' + esc(id) + '" aria-label="Retirer cette photo">' + ic('x', 18, 2) + '</button></span>';
  }).join('');
  const nuove = b.file.map(function (f) { return '<span><img alt="" src="' + f.url + '"></span>'; }).join('');
  return testa(false) + banda(b._id ? 'modifier l’article' : 'nouvel article', '', b._id ? '#articolo-' + b._id : '#aggiungi') + '<main>' +
    campo('titolo', 'Titre', 'text', b.titolo, 'Par exemple : Nouvel An à Naples') +
    areaTesto('testo', 'Texte', b.testo, 'Raconte… Laisse une ligne vide pour commencer un nouveau paragraphe.', 260) +
    (vecchie || nuove ? '<div class="anteprime">' + vecchie + nuove + '</div>' : '') +
    '<label class="scegli" for="f-file">' + ic('plus', 22) + (vecchie || nuove ? 'Ajouter d’autres photos' : 'Ajouter des photos (facultatif)') + '</label>' +
    '<input class="nascosto" id="f-file" type="file" accept="image/*" multiple>' +
    '<div class="nota">' + ic('book', 24) + '<span>Il sortira dans le numéro de ' + nomeMese(numero, false) + ', le 1er ' + nomeMese(meseDopo(numero), false) + '.</span></div>' +
    bottoneSalva('salva-articolo', b._id ? 'Enregistrer les modifications' : 'Ajouter au magazine') +
    (b._id ? bottoneElimina('Rivista', b._id, '#rivista') : '') + '</main>' + menu('', false);
}
function paginaModificaArticolo(id) {
  const a = articoli().find(function (x) { return String(x.id) === id; });
  if (!a) return testa(false) + banda('modifier l’article', '', '#rivista') + '<main><p class="vuoto">Article introuvable.</p></main>' + menu('', false);
  if (!puoCambiare(a)) return nonTuo('modifier l’article', '#articolo-' + id);
  if (!stato.bozza || stato.bozza._id !== String(id))
    stato.bozza = { _f: 'articolo', _id: String(id), numero: a.numero, titolo: String(a.titolo || ''), testo: String(a.testo || ''), esistenti: fotoDi(a), file: [] };
  return paginaNuovoArticolo();
}
async function salvaArticolo() {
  const b = stato.bozza;
  stato.erroreForm = !b.titolo.trim() ? 'Écris un titre.' : !b.testo.trim() ? 'Écris le texte de l’article.' : '';
  if (stato.erroreForm) { disegna(); return; }
  stato.salvo = true; disegna();
  try {
    for (let i = 0; i < b.file.length; i++) {
      if (b.file[i].id) continue;
      avviso('J’envoie la photo ' + (i + 1) + ' sur ' + b.file.length + '…');
      const up = await chiama('carica', { cartella: 'foto', tipo: 'image/jpeg', base64: await riduciFoto(b.file[i].f) });
      if (!up.ok) throw erroreDelPortiere(up.errore);
      b.file[i].id = up.file;
    }
  } catch (e) {
    stato.salvo = false;
    if (e.message !== 'accesso') { stato.erroreForm = 'Impossible d’envoyer les photos. Touche à nouveau : je reprends là où je me suis arrêté.'; disegna(); }
    return;
  }
  stato.salvo = false;
  const dati = { titolo: b.titolo.trim(), testo: b.testo.trim(), foto: b.esistenti.concat(b.file.map(function (f) { return f.id; })).join(',') };
  if (!b._id) dati.numero = meseOra();
  salvaCome('Rivista', dati, function (r) { return '#articolo-' + r.id; }, 'Article ajouté au magazine');
}


/* ---------- lingue e traduzioni ---------- */
stato.trad = {}; stato.daTradurre = {};
function tr(k, i, orig) { const t = stato.trad[k]; return t && t.on && t.testi ? t.testi[i] : orig; }
function bottoneTraduci(k, testi) {
  if (!testi.some(function (x) { return String(x || '').trim(); })) return '';
  stato.daTradurre[k] = testi.map(function (x) { return String(x || ''); });
  const t = stato.trad[k];
  return '<button class="traduci" data-traduci="' + esc(k) + '">' + (t && t.caricando ? 'Traduction…' : t && t.on ? 'Voir l’original' : 'Traduire') + '</button>';
}
async function traduci(k) {
  const t = stato.trad[k];
  if (t && t.caricando) return;
  if (t && t.testi) { t.on = !t.on; disegna(); return; }
  stato.trad[k] = { caricando: true }; disegna();
  try {
    const r = await chiama('traduci', { testi: stato.daTradurre[k], lingua: LINGUA });
    if (!r.ok) throw erroreDelPortiere(r.errore);
    stato.trad[k] = { testi: r.testi, on: true };
  } catch (e) {
    delete stato.trad[k];
    if (e.message !== 'accesso') avviso('Impossible de traduire. Réessaie.');
  }
  disegna();
}
async function cambiaLingua(l) {
  if (l === LINGUA || stato.salvo) return;
  stato.salvo = true; stato.erroreForm = ''; disegna();
  try {
    const r = await chiama('profilo', { lingua: l });
    if (!r.ok) throw erroreDelPortiere(r.errore);
    mem.set('lingua', l); mem.del('dati');
    location.reload();
  } catch (e) {
    stato.salvo = false;
    if (e.message !== 'accesso') { stato.erroreForm = erroreDaMostrare(e, 'Impossible d’enregistrer. Vérifie ta connexion et réessaie.'); disegna(); }
  }
}

/* ---------- notifiche ---------- */
const ONESIGNAL = { appId: '6cb96755-bb75-43cb-8cad-8c648100119a', safari_web_id: 'web.onesignal.auto.68a9d4a9-72e3-41ba-a788-4f8badeb71ae' };
const CATEGORIE = [
  ['radio', 'Nouveaux messages radio', 'dès qu’ils arrivent'],
  ['eventi', 'Anniversaires et événements', 'le matin même'],
  ['rivista', 'Le magazine', 'rappels pour écrire et le nouveau numéro'],
  ['novita', 'Photos, recettes et conseils', 'quand quelqu’un ajoute quelque chose']
];
let os = null, osAvviato = false;
stato.notif = { supportato: null, attive: false };
function suIPhoneNelBrowser() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const installata = window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  return ios && !installata;
}
function aggiornaStatoNotifiche() {
  if (!os) return;
  try {
    stato.notif = { supportato: os.Notifications.isPushSupported(), attive: !!(os.User.PushSubscription.optedIn && os.Notifications.permission) };
  } catch (e) {}
  if (location.hash === '#spazio') disegna();
}
function avviaNotifiche() {
  if (PROVA) { stato.notif.supportato = false; return; }
  if (osAvviato || !stato.token || !stato.io) return;
  osAvviato = true;
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(async function (OneSignal) {
    try {
      await OneSignal.init({ appId: ONESIGNAL.appId, safari_web_id: ONESIGNAL.safari_web_id,
        serviceWorkerPath: 'casa/sw.js', serviceWorkerParam: { scope: '/casa/' }, notifyButton: { enable: false },
        welcomeNotification: { title: 'Casa Spadaro', message: 'Super, à partir d’aujourd’hui tu recevras les notifications de Casa Spadaro !' } });
      await OneSignal.login(String(stato.io.id));
      os = OneSignal;
      OneSignal.User.PushSubscription.addEventListener('change', aggiornaStatoNotifiche);
      OneSignal.Notifications.addEventListener('permissionChange', aggiornaStatoNotifiche);
      aggiornaStatoNotifiche();
    } catch (e) { stato.notif.supportato = false; if (location.hash === '#spazio') disegna(); }
  });
}
function attivaNotifiche() {
  if (!os) { avviso('Un instant, je prépare les notifications…'); return; }
  try {
    const p = os.Notifications.permission ? os.User.PushSubscription.optIn() : os.Notifications.requestPermission().then(function () { return os.User.PushSubscription.optIn(); });
    Promise.resolve(p).then(function () { setTimeout(aggiornaStatoNotifiche, 800); }).catch(function () {});
  } catch (e) {}
}
function preferenze() {
  const v = String((stato.io && stato.io.notifiche) || 'rivista,radio,eventi');
  return v === 'nessuna' ? [] : v.split(',');
}
function sezioneNotifiche() {
  let stato1;
  if (PROVA) stato1 = '<p class="vuoto">Les notifications sont désactivées dans la version de test.</p>';
  else if (suIPhoneNelBrowser()) stato1 = '<p class="vuoto">Sur iPhone, les notifications n’arrivent que si tu ouvres l’app depuis son icône sur l’écran d’accueil.</p>';
  else if (stato.notif.supportato === false) stato1 = '<p class="vuoto">Ce téléphone ou navigateur ne peut pas recevoir les notifications de l’app.</p>';
  else if (stato.notif.attive) stato1 = '<div class="nota">' + ic('bell', 24) + '<span>Notifications activées sur ce téléphone.</span></div>';
  else stato1 = '<button class="cta" data-azione="attiva-notifiche">Activer les notifications</button>' +
    '<em style="font:italic 400 13px/1.4 var(--serif);color:var(--grafite)">Le téléphone te demandera l’autorisation : touche « Autoriser ».</em>';
  const pref = preferenze();
  const scelte = CATEGORIE.map(function (c) {
    return '<label class="interruttore"><span class="t"><strong>' + c[1] + '</strong><em>' + c[2] + '</em></span>' +
      '<input type="checkbox" data-notifica="' + c[0] + '"' + (pref.indexOf(c[0]) >= 0 ? ' checked' : '') + '></label>';
  }).join('');
  return '<section><h2 class="etichetta">Notifications</h2>' + stato1 + '<div>' + scelte + '</div></section>';
}
function salvaPreferenze() {
  const scelte = Array.prototype.filter.call(document.querySelectorAll('[data-notifica]'), function (x) { return x.checked; })
    .map(function (x) { return x.dataset.notifica; });
  if (stato.io) stato.io.notifiche = scelte.length ? scelte.join(',') : 'nessuna';
  salvaProfilo({ notifiche: scelte.length ? scelte.join(',') : 'nessuna' }, 'Préférences enregistrées');
}

/* ---------- dove siamo ---------- */
let mappa = null;
function doveOggi() {
  const oggi = isoGiorno();
  const viaggi = eventiAgenda().filter(function (e) { return e.tipo === 'viaggio' && e.da <= oggi && oggi <= e.a; });
  return persone().map(function (p) {
    const v = viaggi.find(function (e) { return e.chi.indexOf(String(p.id)) >= 0; });
    return v ? { p: p, citta: String(v.dove).trim(), viaggio: v, valigia: v.da === oggi || v.a === oggi }
             : { p: p, citta: String(p.citta || '').trim() };
  }).filter(function (x) { return x.citta; });
}
function luogo(citta) {
  const l = ((stato.dati && stato.dati.luoghi) || []).find(function (x) { return String(x.citta).trim().toLowerCase() === citta.toLowerCase(); });
  return l && l.lat !== '' ? { lat: Number(l.lat), lng: Number(l.lng) } : null;
}
function gruppiCitta() {
  const g = {};
  doveOggi().forEach(function (x) {
    const k = x.citta.toLowerCase();
    if (!g[k]) g[k] = Object.assign({ nome: x.citta, chi: [] }, luogo(x.citta) || {});
    g[k].chi.push(x);
  });
  return Object.keys(g).map(function (k) { return g[k]; }).sort(function (a, b) { return b.chi.length - a.chi.length; });
}
function paginaMappa() {
  const gruppi = gruppiCitta();
  const lista = gruppi.map(function (g) {
    const casa = g.chi.filter(function (x) { return !x.viaggio; }).map(function (x) { return x.p.nome; });
    const via = g.chi.filter(function (x) { return x.viaggio; }).map(function (x) {
      return x.p.nome + (x.viaggio.a === isoGiorno() ? ', rentre aujourd’hui' : ', en voyage jusqu’à ' + giornoLungo(x.viaggio.a));
    });
    const righe = (casa.length ? [casa.join(', ')] : []).concat(via);
    return '<div class="ev"><span class="t"><strong>' + esc(g.nome) + '</strong><em>' + righe.map(esc).join('<br>') +
      (g.lat == null ? '<br>je cherche la ville sur la carte…' : '') + '</em></span><span class="pila-l">' +
      g.chi.slice(0, 5).map(function (x) { return avatar(x.p, 30, x.valigia); }).join('') + '</span></div>';
  }).join('');
  return testa(false) + banda('où on est', 'oggi') + '<div id="mappa" class="mappa" role="img" aria-label="Carte des villes de la famille"></div>' +
    '<main>' + (lista || '<p class="vuoto">Ajoute les personnes et leurs villes dans l’onglet Persone.</p>') + '</main>' + menu('mappa', false);
}
function avviaMappa() {
  const el = document.getElementById('mappa');
  if (!el || !window.L) return;
  const gruppi = gruppiCitta().filter(function (g) { return g.lat != null && !isNaN(g.lat); });
  mappa = L.map(el, { minZoom: 3, maxZoom: 15, zoomSnap: 0.5 });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
  }).addTo(mappa);
  if (stato.vista) mappa.setView(stato.vista.c, stato.vista.z);
  else if (gruppi.length) mappa.fitBounds(L.latLngBounds(gruppi.map(function (g) { return [g.lat, g.lng]; })), { paddingTopLeft: [70, 60], paddingBottomRight: [110, 30], maxZoom: 7 });
  else mappa.setView([46, 9], 4);
  const livello = L.layerGroup().addTo(mappa);
  function segni() {
    livello.clearLayers();
    const grappoli = [];
    gruppi.forEach(function (g) {
      const pt = mappa.latLngToContainerPoint([g.lat, g.lng]);
      const vicino = grappoli.find(function (c) { return c.pt.distanceTo(pt) < 30; });
      if (vicino) vicino.membri.push(g); else grappoli.push({ pt: pt, membri: [g] });
    });
    grappoli.forEach(function (c) {
      const affollato = grappoli.some(function (o) { return o !== c && o.pt.distanceTo(c.pt) < 110; });
      const chi = [].concat.apply([], c.membri.map(function (m) { return m.chi; }));
      const nome = c.membri[0].nome + (c.membri.length > 1 ? ' et les autres' : '');
      const html = '<span class="punto"></span><span class="pila">' +
        chi.slice(0, 3).map(function (x) { return avatar(x.p, 30, x.valigia); }).join('') +
        (chi.length > 3 ? '<span class="av" style="width:30px;height:30px;font-size:12px">+' + (chi.length - 3) + '</span>' : '') +
        '</span>' + (affollato ? '' : '<span class="nomec">' + esc(nome) + '</span>');
      L.marker([c.membri[0].lat, c.membri[0].lng], { icon: L.divIcon({ className: 'segno', html: html, iconSize: [0, 0] }), keyboard: false, interactive: false }).addTo(livello);
    });
  }
  segni();
  mappa.on('zoomend', segni);
  mappa.on('moveend', function () { stato.vista = { c: mappa.getCenter(), z: mappa.getZoom() }; });
}

/* ---------- disegnare e navigare ---------- */
function disegna() {
  const app = document.getElementById('app');
  if (mappa) { mappa.remove(); mappa = null; }
  if (!stato.token) { app.innerHTML = paginaPin(); return; }
  const id = (location.hash || '#home').slice(1);
  if (id === 'spazio') app.innerHTML = paginaSpazio();
  else if (id === 'famiglia') app.innerHTML = paginaFamiglia();
  else if (id === 'agenda') app.innerHTML = paginaAgenda();
  else if (id === 'mappa') { app.innerHTML = paginaMappa(); avviaMappa(); }
  else if (id === 'aggiungi') app.innerHTML = paginaAggiungi();
  else if (id === 'nuovo-evento') app.innerHTML = paginaNuovoEvento();
  else if (id === 'idee') app.innerHTML = paginaIdee(stato.ultimaCat || 'letture');
  else if (/^idee-/.test(id) && CAT_IDEE[id.slice(5)]) { stato.ultimaCat = id.slice(5); app.innerHTML = paginaIdee(id.slice(5)); }
  else if (id === 'ricette') app.innerHTML = paginaRicette();
  else if (id === 'album') app.innerHTML = paginaAlbum();
  else if (id === 'rivista') app.innerHTML = paginaRivista('');
  else if (/^rivista-\d{4}-\d{2}$/.test(id)) app.innerHTML = paginaRivista(id.slice(8));
  else if (/^articolo-/.test(id)) app.innerHTML = paginaArticolo(id.slice(9));
  else if (id === 'nuovo-articolo') app.innerHTML = paginaNuovoArticolo();
  else if (/^modifica-articolo-/.test(id)) app.innerHTML = paginaModificaArticolo(id.slice(18));
  else if (/^foto-/.test(id)) app.innerHTML = paginaFoto(id.slice(5));
  else if (id === 'nuove-foto') app.innerHTML = paginaNuoveFoto();
  else if (id === 'radio') app.innerHTML = paginaRadio();
  else if (id === 'nuovo-messaggio') app.innerHTML = paginaNuovoMessaggio();
  else if (/^ricetta-/.test(id)) app.innerHTML = paginaRicetta(id.slice(8));
  else if (id === 'nuovo-consiglio') app.innerHTML = paginaNuovoConsiglio();
  else if (id === 'nuova-ricetta') app.innerHTML = paginaNuovaRicetta();
  else if (/^modifica-evento-/.test(id)) app.innerHTML = paginaModificaEvento(id.slice(16));
  else if (/^modifica-consiglio-/.test(id)) app.innerHTML = paginaModificaConsiglio(id.slice(19));
  else if (/^modifica-ricetta-/.test(id)) app.innerHTML = paginaModificaRicetta(id.slice(17));
  else if (/^modifica-foto-/.test(id)) app.innerHTML = paginaModificaFoto(id.slice(14));
  else if (/^modifica-messaggio-/.test(id)) app.innerHTML = paginaModificaMessaggio(id.slice(19));
  else if (PROSSIME[id]) app.innerHTML = paginaProssima(id);
  else app.innerHTML = paginaHome();
}
window.addEventListener('hashchange', function () {
  stato.esci = false; stato.erroreForm = ''; stato.conferma = '';
  if (stato.bozza && stato.bozza._id && location.hash.indexOf(stato.bozza._id) < 0) stato.bozza = null;
  if (location.hash !== '#nuovo-messaggio') rilasciaMicrofono();
  if (stato.bozza && stato.bozza.fase === 'registro' && location.hash !== '#nuovo-messaggio') stato.bozza.fase = 'pronto';
  fermaAudio(); disegna(); window.scrollTo(0, 0);
});
document.addEventListener('click', function (e) {
  const b = e.target.closest('[data-k],[data-lingua],[data-traduci],[data-azione],[data-mese],[data-giorno],[data-tipo],[data-chi],[data-campo],[data-suona],[data-elimina],[data-togli],[data-testo]');
  if (!b) return;
  const d = b.dataset;
  if (d.k) premi(d.k);
  else if (d.lingua) cambiaLingua(d.lingua);
  else if (d.traduci) traduci(d.traduci);
  else if (d.azione === 'esci') { if (stato.esci) esci(); else { stato.esci = true; disegna(); } }
  else if (d.azione === 'salva-evento') { if (!stato.salvo) salvaEvento(); }
  else if (d.azione === 'salva-consiglio') { if (!stato.salvo) salvaConsiglio(); }
  else if (d.azione === 'salva-ricetta') { if (!stato.salvo) salvaRicetta(); }
  else if (d.campo) { stato.bozza[d.campo] = d.valore; disegna(); }
  else if (d.suona) { sblocca(); suona(d.suona); }
  else if (d.azione === 'attiva-notifiche') attivaNotifiche();
  else if (d.testo) { mem.set('testo', d.testo); applicaTesto(); disegna(); }
  else if (d.azione === 'salva-citta') { if (!stato.salvo) salvaProfilo({ citta: stato.bozza.citta }, 'Ville mise à jour'); }
  else if (d.togli) { stato.bozza.esistenti = stato.bozza.esistenti.filter(function (x) { return x !== d.togli; }); disegna(); }
  else if (d.azione === 'salva-articolo') { if (!stato.salvo) salvaArticolo(); }
  else if (d.elimina) { if (!stato.salvo) elimina(d.elimina, d.id, d.poi); }
  else if (d.azione === 'salva-modfoto') { if (!stato.salvo) { const b = stato.bozza; salvaCome('Album', { didascalia: b.didascalia.trim(), data: b.data, in_rivista: b.rivista ? 'sì' : '' }, '#foto-' + b._id, ''); } }
  else if (d.azione === 'salva-modmsg') { if (!stato.salvo) salvaCome('Radio', { titolo: stato.bozza.titolo.trim() || 'Un message' }, '#radio', ''); }
  else if (d.azione === 'salva-foto') { if (!stato.salvo) salvaFoto(); }
  else if (d.azione === 'registra') { sblocca(); iniziaRegistrazione(); }
  else if (d.azione === 'ferma-reg') { if (grezzo) grezzo.ferma(); else if (registratore) registratore.stop(); }
  else if (d.azione === 'riascolta') { sblocca(); suona('bozza', stato.bozza.blob); }
  else if (d.azione === 'ricomincia') { fermaAudio(); stato.bozza.fase = 'pronto'; stato.bozza.blob = null; disegna(); }
  else if (d.azione === 'salva-messaggio') { if (!stato.salvo) salvaMessaggio(); }
  else if (d.mese) {
    const n = new Date(stato.mese.a, stato.mese.m + Number(d.mese), 1);
    stato.mese = { a: n.getFullYear(), m: n.getMonth() }; stato.giorno = ''; disegna();
  }
  else if (d.giorno) { stato.giorno = stato.giorno === d.giorno ? '' : d.giorno; disegna(); }
  else if (d.tipo) { stato.bozza.tipo = d.tipo; stato.erroreForm = ''; disegna(); }
  else if (d.chi) {
    const i = stato.bozza.chi.indexOf(d.chi);
    if (i >= 0) stato.bozza.chi.splice(i, 1); else stato.bozza.chi.push(d.chi);
    disegna();
  }
});
document.addEventListener('input', function (e) {
  if (stato.bozza && e.target.name) stato.bozza[e.target.name] = e.target.value;
});
document.addEventListener('change', function (e) {
  if (e.target.id === 'f-avatar' && e.target.files && e.target.files[0]) { cambiaAvatar(e.target.files[0]); return; }
  if (e.target.id === 'f-file' && stato.bozza) {
    Array.prototype.forEach.call(e.target.files || [], function (f) {
      if (/^image\//.test(f.type) || /\.(heic|heif|jpe?g|png|webp)$/i.test(f.name)) stato.bozza.file.push({ f: f, url: URL.createObjectURL(f) });
    });
    stato.erroreForm = ''; disegna();
  } else if (e.target.dataset && e.target.dataset.notifica) {
    salvaPreferenze();
  } else if (e.target.dataset && e.target.dataset.spunta && stato.bozza) {
    stato.bozza[e.target.dataset.spunta] = e.target.checked;
  }
});
document.addEventListener('keydown', function (e) {
  if (stato.token) return;
  if (/^\d$/.test(e.key)) premi(e.key);
  else if (e.key === 'Backspace') premi('x');
});
let ultimoCarico = 0;
async function aggiorna() {
  if (!stato.token || Date.now() - ultimoCarico < 30000) return;
  ultimoCarico = Date.now();
  try { await carica(); if (!/^#(nuov|modifica)/.test(location.hash)) disegna(); }
  catch (e) { if (e.message !== 'accesso') avviso('Connexion impossible : voici la dernière version enregistrée.'); }
}
document.addEventListener('visibilitychange', function () { if (!document.hidden) aggiorna(); });

applicaTesto();
disegna();
aggiorna();
avviaNotifiche();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
