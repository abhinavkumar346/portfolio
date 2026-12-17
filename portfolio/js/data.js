/* ==========================================================================
   data.js — all editable content lives here. Edit this file, not the markup.
   Anything marked TODO is an asset or URL that was not supplied.
   ========================================================================== */
window.DATA = {
  links: {
    email: "abhinav91422@gmail.com",
    github: "https://github.com/abhinavkumar346",
    linkedin: "https://www.linkedin.com/in/abhinav-kumar-989770324/",
    leetcode: "https://leetcode.com/u/Abhinav_kumar346/",
  },

  education: [
    {
      id: "kiit",
      name: "Kalinga Institute of Industrial Technology (KIIT)",
      place: "Bhubaneswar, Odisha, India",
      logo: "assets/logos/kiit-logo.png", // TODO: replace with the official KIIT logo
      logoAlt: "KIIT logo",
      summary: "B.Tech — Electronics and Computer Science Engineering (ECSE)",
      details: [
        ["Duration", "August 2024 – August 2028"],
        ["Current CGPA", "7.67"],
        ["Focus", "C, C++, Java, Python, HTML, CSS, NumPy, machine learning algorithms, OOP, problem solving"],
      ],
      // Semester grades exactly as shown on the academic portal. Letter grades are not converted to numbers (legend not supplied).
      grades: [
        { label: "Semester 1", term: "Autumn 2024\u201325", subjects: [["Physics","PH10001","B"],["Differential Equations and Linear Algebra","MA11001","C"],["Science of Living Systems","LS10001","C"],["Environmental Science","CH10003","E"],["Physics Lab","PH19001","O"],["Programming Lab","CS13001","O"],["Engineering Drawing and Graphics","CE18001","A"],["Elements of Machine Learning","EE10001","C"],["Smart Materials","PH10003","B"]] },
        { label: "Semester 2", term: "Spring 2024\u201325", subjects: [["Chemistry","CH10001","B"],["English","HS10001","B"],["Basic Electronics","EC10001","C"],["Chemistry Lab","CH19001","E"],["Engineering Lab","EX19001","A"],["Workshop","ME18001","O"],["Communication Lab","HS18001","E"],["Basic Electrical Engineering","EE10002","A"],["Creativity, Innovation and Entrepreneurship","PS10045","C"]] },
        { label: "Semester 3", term: "Autumn 2025\u201326", subjects: [["Scientific and Technical Writing","EX20003","A"],["Probability and Statistics","MA21001","B"],["Data Structures","CS21001","A"],["Data Structures Laboratory","CS29001","O"],["Signals and Systems","EC20001","A"],["Electronic Circuits","EC21001","C"],["Signal Processing Lab","EC29003","E"],["Computer System and Architecture","CS20005","C"],["PCB Design","EC28007","E"]] },
        { label: "Semester 4", term: "Spring 2025\u201326", subjects: [["Industry 4.0 Technologies","EX20001","A"],["Communication Engineering","EC20008","B"],["Electronic Circuits Lab","EC29001","E"],["Discrete Mathematics","MA21002","B"],["Operating Systems","CS20002","E"],["Database Management Systems","CS20006","E"],["Database Management Systems Laboratory","CS29006","A"],["Programming With Python and Java","CS29008","O"],["Organizational Behaviour","HS20220","B"]] },
      ],
    },
    {
      id: "radiant",
      name: "Radiant International School",
      place: "Patna, Bihar, India",
      logo: "assets/logos/radiant-logo.png", // TODO: replace with the official school logo
      logoAlt: "Radiant International School logo",
      summary: "CBSE schooling — Class X and Class XII",
      details: [
        ["Class X", "2022"],
        ["Class XII", "2024 · Physics, Chemistry, Mathematics and Computer Science"],
      ],
      // [subject, marks out of 100]. A third value marks an additional subject, left out of the overall figure.
      marks: [
        { label: "Class 10th (2022)", subjects: [["English Language & Literature",83],["Hindi Course-B",74],["Mathematics Standard",75],["Science",92],["Social Science",85],["Artificial Intelligence",88,true]] },
        { label: "Class 12th (2024)", subjects: [["English Core",74],["Physics",68],["Chemistry",81],["Mathematics",61],["Computer Science",61]] },
      ],
    },
  ],

  // Each skill: [name, icon file in assets/icons]. The same skill may appear in several categories.
  skills: [
    { name: "Programming", logo: "programming.png", items: [["C","c.svg"],["C++","cplusplus.svg"],["Python","python.svg"],["Java","java.svg"],["JavaScript","javascript.svg"]] },
    { name: "Machine Learning", logo: "machine-learning.png", items: [["NumPy","numpy.svg"],["Pandas","pandas.svg"],["Scikit-learn","scikitlearn.svg"],["Matplotlib","matplotlib.svg"]] },
    { name: "Deep Learning", logo: "deep-learning.png", items: [["TensorFlow","tensorflow.svg"],["Keras","keras.svg"]] },
    { name: "Computer Vision", logo: "vision.png", items: [["OpenCV","opencv.svg"],["MediaPipe","mediapipe.svg"],["Pillow (PIL)","pillow.png"],["YOLO","yolo.svg"]] },
    { name: "Web Design", logo: "web.png", items: [["HTML","html5.svg"],["CSS","css.svg"],["JavaScript","javascript.svg"]] },
  ],

  // Verification links come from Certificates/links.txt.
  certifications: [
    { title: "Machine Learning Specialization", issuer: "DeepLearning.AI · Coursera", date: "Dec 10, 2025",
      blurb: "Three-course specialization: supervised learning, advanced learning algorithms, and unsupervised learning, recommenders and reinforcement learning.",
      image: "assets/certs/machine-learning-specialization.png", pdf: "assets/certs/machine-learning-specialization.pdf",
      verify: "https://www.coursera.org/account/accomplishments/specialization/XQSN3N223AP9" },
    { title: "Crash Course on Python", issuer: "Google · Coursera", date: "Dec 30, 2025",
      blurb: "Python programming fundamentals.",
      image: "assets/certs/crash-course-on-python.png", pdf: "assets/certs/crash-course-on-python.pdf",
      verify: "https://www.coursera.org/account/accomplishments/records/47SQBPEY8930" },
    { title: "Custom Models, Layers, and Loss Functions with TensorFlow", issuer: "DeepLearning.AI · Coursera", date: "May 7, 2026",
      blurb: "Building custom models, layers and loss functions in TensorFlow.",
      image: "assets/certs/custom-models-layers-loss-tensorflow.png", pdf: "assets/certs/custom-models-layers-loss-tensorflow.pdf",
      verify: "https://www.coursera.org/account/accomplishments/verify/TJ97ODK2YNHA" },
    { title: "Custom and Distributed Training with TensorFlow", issuer: "DeepLearning.AI · Coursera", date: "Jun 10, 2026",
      blurb: "Custom training loops and distributed training in TensorFlow.",
      image: "assets/certs/custom-distributed-training-tensorflow.png", pdf: "assets/certs/custom-distributed-training-tensorflow.pdf",
      verify: "https://www.coursera.org/account/accomplishments/records/VJQE97AP43P2" },
  ],

  // Taken from the repositories and their READMEs. No project thumbnails were supplied,
  // so each card uses its lead technology logo.  TODO: add thumbnails to assets/ if wanted.
  projects: [
    { name: "Saarthi — Driver Drowsiness Detection", icon: "opencv.svg",
      short: "Real-time drowsiness detection with an auto-tracking pan-tilt camera and buzzer alert.",
      tech: ["Python","OpenCV","MediaPipe","NumPy","PySerial","Arduino","ESP32-CAM"],
      repo: "https://github.com/abhinavkumar346/Driver-Drowsiness-Detection",
      more: ["Built as a 5th-semester Electronic Product Development project. The software measures eye openness (EAR), mouth openness (MAR) and the share of recent time with closed eyes (PERCLOS) from MediaPipe Face Mesh landmarks.",
             "The alert fires when the eyes stay closed for 2 seconds, or PERCLOS exceeds 30% over the last 60 seconds. An Arduino drives a buzzer and a two-servo pan-tilt mount that keeps the driver's face centred, using a proportional controller with a dead-band and step limit.",
             "Video comes from an ESP32-CAM over Wi-Fi or a normal webcam. It is an educational prototype, not a certified safety device."] },
    { name: "U-Net Pet Image Segmentation", icon: "tensorflow.svg",
      short: "A U-Net built from scratch to cut pets out of their backgrounds.",
      tech: ["Python","TensorFlow","Keras","OpenCV","NumPy","Matplotlib","Pillow"],
      repo: "https://github.com/abhinavkumar346/U-Net-for-pet-image-segmentation",
      more: ["A 21.09M-parameter U-Net written layer by layer in Keras, trained on 1,024 images from the Oxford-IIIT Pet dataset (1,536 image/mask pairs in total).",
             "Training uses synchronized image/mask augmentation, batch normalization and an IoU-driven learning-rate and early-stopping schedule. It reaches 0.819 validation IoU and 92.0% pixel accuracy.",
             "The README also lists its limits: mild overfitting, and weaker results on cluttered backgrounds."] },
    { name: "Bird Bounding Box Regressor", icon: "tensorflow.svg",
      short: "Transfer learning with MobileNetV2 to localize a bird in an image.",
      tech: ["Python","TensorFlow","Keras","MobileNetV2","NumPy","OpenCV","Matplotlib"],
      repo: "https://github.com/abhinavkumar346/-bird_localization_model_using_-MobileNetV2-",
      more: ["Treats localization as regression: an ImageNet-pretrained MobileNetV2 with a custom dense head predicts four normalized box coordinates for the single bird in each image.",
             "Trained for 50 epochs with MSE loss and SGD on the Caltech Birds-2010 dataset, evaluated with IoU. It assumes exactly one bird per image and gives no confidence score.",
             "Built as a learning exercise from the DeepLearning.AI TensorFlow: Advanced Techniques specialization."] },
    { name: "House Price Prediction", icon: "scikitlearn.svg",
      short: "Bengaluru house-price predictor served through a Flask REST API.",
      tech: ["Python","Scikit-learn","Flask","NumPy","Pandas","Matplotlib","JavaScript"],
      repo: "https://github.com/abhinavkumar346/House-Price-Prediction",
      more: ["A full-stack ML app: outlier removal per location, one-hot encoding, and a Linear Regression model that predicts price from location, square footage, bathrooms and BHK.",
             "A Flask backend exposes the model through a REST API, and a vanilla HTML/CSS/JS front end loads the locations live and formats prices in thousands, lakhs or crores."] },
    { name: "Movie Recommendation System", icon: "streamlit.svg",
      short: "Content-based movie recommendations with live posters.",
      tech: ["Python","Streamlit","Pandas","NumPy","Scikit-learn","TMDB API"],
      repo: "https://github.com/abhinavkumar346/Movie-recommendation-system",
      more: ["A Streamlit app that recommends similar movies from a precomputed similarity matrix, with fuzzy matching of titles.",
             "Movie posters are fetched in real time from the TMDB API."] },
    { name: "Audio Noise Remover", icon: "flask.svg",
      short: "Upload audio, get a cleaned version back using spectral gating.",
      tech: ["Python","Flask","NumPy","Librosa","SciPy","SoundFile","HTML","CSS","JavaScript"],
      repo: "https://github.com/abhinavkumar346/noise_remover_app",
      more: ["A Flask web app that estimates the noise floor from the first 0.5 seconds, builds a spectral mask from the STFT, smooths it with a median filter and reconstructs the audio.",
             "Audio is processed in memory and returned as a WAV download. It works best on stationary background noise."] },
    { name: "Calculator App", icon: "flask.svg",
      short: "iPhone-style web calculator with server-side calculations.",
      tech: ["Python","Flask","JavaScript","HTML","CSS"],
      repo: "https://github.com/abhinavkumar346/calculator_app",
      more: ["Supports arithmetic, trigonometric functions in degrees and square roots, with full keyboard support.",
             "Calculations run through a /calculate API endpoint, with error handling for division by zero, invalid input and negative square roots."] },
    { name: "Customer Purchase Predictor", icon: "python.svg",
      short: "Repository without a published description yet.",
      tech: ["See repository"],
      repo: "https://github.com/abhinavkumar346/Customer_Purchase_Predictor",
      more: ["TODO: this repository has no README or description on GitHub, so no details are shown here. Add a README to the repo and update this entry in js/data.js."] },
  ],

  art: [
    { src: "assets/art/sketch-1-portrait-graphite.jpg", w: 2576, h: 1932, n: "No. 1", time: "Approximately 7 hours", medium: "Graphite on paper",
      alt: "Graphite portrait sketch of a young woman glancing sideways with a slight smile" },
    { src: "assets/art/sketch-2-portrait-graphite.jpg", w: 1932, h: 2576, n: "No. 2", time: "Approximately 4 hours", medium: "Graphite on paper",
      alt: "Graphite portrait sketch of a woman with pinned-back wavy hair against a dark, softly shaded background" },
    { src: "assets/art/sketch-3-portrait-graphite.jpg", w: 1932, h: 2576, n: "No. 3", time: "Approximately 10 hours", medium: "Graphite on paper",
      alt: "Graphite portrait sketch of a woman's face seen at an angle, with detailed eyes and deep shaded hair" },
  ],

  lessons: [
    ["Patience & sustained focus", "Hours on one piece built the stamina that debugging and model experiments demand."],
    ["Attention to detail", "Missing a small proportion spoils a portrait, much as a small bug or wrong assumption spoils a system."],
    ["Commitment to quality", "I review and refine rather than settle for the first acceptable result, while respecting deadlines."],
    ["Discipline", "Self-taught progress came from steady practice with no curriculum, the same way I learn new technologies."],
    ["Visual thinking", "Reading shapes, contrast and structure complements my interest in computer vision."],
    ["Iterative improvement", "Observe, analyse, adjust, evaluate, refine: the loop behind both sketching and engineering."],
  ],
};
