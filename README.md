# English Dictionary Web App

A simple and easy-to-use English dictionary web application that provides instant word definitions, phonetics, and audio pronunciations.

![screenshot](screenshot.png)

## Description

This web app allows users to quickly look up English words and get their meanings. It's built with a clean and minimalist user interface, making it accessible for everyone. The app fetches data from a free dictionary API to provide accurate and up-to-date information.

## Features

-   **Word Search**: Enter any English word in the search box to get its definition.
-   **Meaning and Phonetics**: Displays the word's meaning and phonetic transcription.
-   **Audio Pronunciation**: Listen to the word's pronunciation with a single click (if available).
-   **Error Handling**: Gracefully handles cases where a word is not found or the API request fails.
-   **Responsive Design**: Works on all devices, including desktops, tablets, and mobile phones.

## Tech Stack

-   **HTML5**: For the structure and content of the web page.
-   **CSS3**: For styling and layout, including responsive design.
-   **JavaScript (ES6)**: For application logic, API integration, and DOM manipulation.

## Installation

To run this project locally, follow these simple steps:

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/english-dictionary.git
    ```
2.  **Navigate to the project directory**:
    ```bash
    cd english-dictionary
    ```
3.  **Open the `EngDictionary.html` file in your web browser**.

That's it! You can now start using the dictionary.

## Usage

1.  **Search for a word**: Type the word you want to look up in the search box and press `Enter`.
2.  **View the definition**: The app will display the word, its meaning, and its phonetic transcription.
3.  **Listen to the pronunciation**: If an audio pronunciation is available, an audio player will appear. Click the play button to listen.

## Folder Structure

```
.
├── EngDictionary.html
├── engdictionery.css
└── engdictionary.js
```

## API Details

This project uses the free [DictionaryAPI](https://dictionaryapi.dev/) to fetch word definitions. It's a simple and powerful API that provides comprehensive dictionary data.

## Future Improvements

Here are some ideas for future enhancements:

-   **Dark Mode**: Add a toggle for a dark-themed UI.
-   **Search History**: Keep a list of recently searched words for quick access.
-   **Offline Support**: Use service workers to enable offline access to previously searched words.
-   **Multiple Meanings**: Display all available meanings and parts of speech for a word.
-   **Synonyms and Antonyms**: Add sections for synonyms and antonyms.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
