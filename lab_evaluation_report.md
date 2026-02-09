# Lab Evaluation 2 - Project Report

## 1. Student Details

**Roll No:** [Your Roll No]  
**Name:** [Your Name]

---

## 2. Lab Details

**Lab Name:** [Lab Name, e.g., Full Stack Development Lab]  
**University:** Amrita Vishwa Vidyapeetham  
**Course Teacher:**
Dr. T. Senthil Kumar  
Professor  
Amrita School of Computing  
Coimbatore - 641112  
Email: t_senthilkumar@cb.amrita.edu

---

## 3. Product Details

**Product Name:** Social Cues Learning Platform  
**Collaborators:**

- **Academic:** [Name/Details]
- **Industry:** [Name/Details]
  **GitHub Repository:** [URL]

---

## 4. About the Use Case

### Why is this portal required for autism kids?

Children with autism often face challenges in understanding social cues, emotions, and abstract concepts like mathematics. Traditional teaching methods may not be effective due to sensory processing differences or communication barriers. This portal provides a **structured, visual, and interactive learning environment** that caters specifically to their needs, allowing them to learn at their own pace in a safe, non-judgmental space.

### Challenges in autism kids that need to be improved

- **Social Interaction:** Difficulty in interpreting facial expressions, body language, and social norms.
- **Communication:** Challenges in verbal and non-verbal communication.
- **Attention Span:** Difficulty focusing on traditional text-based learning materials.
- **Abstract Thinking:** Grasping abstract concepts like numbers without concrete visual aids.
- **Sensory Overload:** Sensitivity to loud noises or cluttered visual environments.

### Highlights and Novelty Proposed

- **Specialized "Feed the Hungry Friend" Math Game:** Transforms abstract math into a concrete, caring activity using visuals (animals/food) to engage children emotionally and cognitively.
- **Emotion Recognition Module:** Uses interactive tiles to teach feelings using real-world emojis and audio definitions.
- **Accessibility First:** Features high contrast modes, text-to-speech (audio hints), and large text options integrated directly into the UI.
- **Calm Design:** Uses a specific color palette (blues, greens) known to be soothing for children with sensory sensitivities.

### Importance of Visualization

Visualization is critical because many autistic individuals are **visual learners**.

- **Concrete Representation:** Images (like carrots for numbers) bridge the gap between abstract symbols and reality.
- **Reduced Cognitive Load:** Visual cues are often processed faster than text, reducing frustration.
- **Engagement:** Bright, friendly graphics maintain attention and make learning feel like play.

---

## 5. List of Strategies/Operations in the Portal

| Operation Name                   | Expected Output                                                                    | Concepts Used from ReactJS                        | How it Improves the Application                                                                                    |
| :------------------------------- | :--------------------------------------------------------------------------------- | :------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------- |
| **Routing**                      | Seamless navigation between Home, Games, and Settings without page reloads.        | `react-router-dom` (BrowserRouter, Routes, Route) | Enables a Single Page Application (SPA) experience, preventing "flashing" screens that can disturb autistic users. |
| **Math Game - State Management** | Interactive game where numbers and visuals update dynamically based on user input. | `useState`, `useEffect`                           | Allows the game to instantly reflect scores, show animations, and generate new problems without reloading.         |
| **Accessibility Context**        | Global settings for Text Size, Contrast, and Sound.                                | `createContext`, `useContext`                     | Ensures user preferences (High Contrast/Large Text) persist across all pages automatically.                        |
| **Component Reusability**        | Consistent interface for cards, buttons, and navigation.                           | Functional Components, Props                      | Ensures a consistent, predictable interface, which is crucial for reducing anxiety in autistic users.              |
| **Audio Feedback**               | Spoken words when clicking tiles.                                                  | Custom Hooks (`useAccessibility`)                 | Provides immediate auditory reinforcement, aiding users with reading difficulties.                                 |

---

## 6. Improvements for Autism Kids

1.  **Contextual Learning:** By associating numbers with feeding animals, children learn math in a "real-world" context of caring for a pet.
2.  **Memory Improvement:** Repetitive, consistent visual cues in the Emotion and Body Language sections help reinforce recognition skills.
3.  **Emotional Regulation:** Learning to identify emotions (Happy, Sad, Angry) helps children understand their own feelings.
4.  **Independent Learning:** The simple interface allows children to navigate with minimal adult supervision.

---

## 7. Outputs & Explanation

### Home Page

_[Paste Screenshot of Home Page Here]_
**Explanation:** The main landing page features large, distinct navigation tiles with icons and colors (Emotions, Body Language, Math Game). It includes accessibility controls for High Contrast and Text Size at the top.

### Math Game ("Feed the Friend")

_[Paste Screenshot of Math Game Here]_
**Explanation:** A visual addition game where the child feeds an animal (e.g., a Rabbit). The numbers `2 + 1` are represented by carrots, making the abstract math concrete.

### Product Description Page

_[Paste Screenshot of Product Description Page Here]_
**Explanation:** Displays the project team details, course information, and collaborator credits as per the lab evaluation requirements.

---

## 8. Similar Products

| Product Name       | URL                                                  | Description                                     | Features                                                   |
| :----------------- | :--------------------------------------------------- | :---------------------------------------------- | :--------------------------------------------------------- |
| **Otsimo**         | [otsimo.com](https://otsimo.com/en/)                 | Special education app for children with autism. | AAC, math games, reading, progress tracking.               |
| **Proloquo2Go**    | [assistiveware.com](https://www.assistiveware.com/)  | Symbol-based communication app.                 | Text-to-speech, visual schedules, customizable vocabulary. |
| **Endless Reader** | [originatorkids.com](http://www.originatorkids.com/) | Educational apps using monsters.                | Highly animated, interactive puzzles, phonics emphasis.    |

---

## 9. Research Labs Working in This Area

1.  **MIT Media Lab - Affective Computing Group:** Researching technology to help people communicate emotion.
2.  **Autism Research Centre (ARC), University of Cambridge:** Experiments on social cue perception.
3.  **Vanderbilt University - TRIAD:** Developing technology-based interventions for ASD.
4.  **Yale Child Study Center:** Investigating eye-tracking and social engagement.

---

## 10. Algorithms Implemented

1.  **Randomization Algorithm (Math Game):** The code uses `Math.random()` to generate unique addition problems (operands 1-5) and select random "distractor" answers to challenge the user appropriately without repetition.
2.  **State-Based UI Rendering:** The React Reconciliation algorithm efficiently updates only the parts of the DOM that change (e.g., moving from "Question" state to "Success" state).
3.  **Navigation Stack Management:** Uses a history stack algorithm (via React Router) to manage browser history.

---

## 11. Feature Enhancements (Future Scope)

| Enhancement                        | Justification                                                                                                                         |
| :--------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| **AI-Based Difficulty Adjustment** | An AI algorithm could track the child's success rate and automatically adjust difficulty to keep them in the "optimal learning zone." |
| **Eye-Tracking Integration**       | Webcams could be used to create games controlled by gaze, training children to look at faces or specific areas.                       |
| **Parent Dashboard**               | A backend-connected dashboard to view progress reports (accuracy, time spent) would help caregivers tailor the learning plan.         |
