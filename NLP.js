const originalQuestions = [
  {
    q: "Natural Language Processing mainly studies the interaction between",
    opts: [
      "Computers and binary data",
      "Computers and human languages",
      "Humans and operating systems",
      "Networks and protocols"
    ],
    ans: 1
  },
  {
    q: "Which of the following is NOT typically considered an NLP task",
    opts: [
      "Machine translation",
      "Part-of-speech tagging",
      "Image classification",
      "Named entity recognition"
    ],
    ans: 2
  },
  {
    q: "In a typical high-level NLP pipeline, which step comes first",
    opts: [
      "Parsing",
      "Text preprocessing and tokenization",
      "Language modelling",
      "Machine translation"
    ],
    ans: 1
  },
  {
    q: "The main motivation for NLP is to",
    opts: [
      "Replace all human translators",
      "Allow computers to process and understand human language at scale",
      "Eliminate the need for programming languages",
      "Store audio more efficiently"
    ],
    ans: 1
  },
  {
    q: "Which subfield is most closely related to NLP",
    opts: [
      "Computer graphics",
      "Computational linguistics",
      "Computer architecture",
      "Embedded systems"
    ],
    ans: 1
  },
  {
    q: "Early NLP systems were mostly",
    opts: [
      "Data-driven neural models",
      "Rule-based systems written by linguists",
      "Image-based systems",
      "Hardware accelerators"
    ],
    ans: 1
  },
  {
    q: "Which of the following is an example of spoken language processing in NLP",
    opts: [
      "Sentence segmentation in text",
      "Speech recognition and speech-to-text",
      "Byte-code optimization",
      "File system indexing"
    ],
    ans: 1
  },
  {
    q: "Converting all tokens to lowercase is an example of",
    opts: [
      "Stemming",
      "Normalization",
      "Parsing",
      "Tagging"
    ],
    ans: 1
  },
  {
    q: "Stopword removal is mainly used to",
    opts: [
      "Remove rare informative words",
      "Remove very frequent function words such as \u201cthe\u201d and \u201cis\u201d",
      "Remove punctuation only",
      "Remove all verbs from text"
    ],
    ans: 1
  },
  {
    q: "A corpus in NLP is best described as",
    opts: [
      "A single sentence",
      "A hardware device",
      "A large, structured collection of texts",
      "A probability distribution"
    ],
    ans: 2
  },
  {
    q: "Lemmatization differs from stemming because lemmatization",
    opts: [
      "Always produces longer words",
      "Maps words to root forms using vocabulary and morphology",
      "Works only for nouns",
      "Works only for verbs"
    ],
    ans: 1
  },
  {
    q: "Which of the following is typically TRUE for standard corpora",
    opts: [
      "They are unlabeled only",
      "They may include annotation such as POS tags or parse trees",
      "They never require licensing",
      "They are always synthetic"
    ],
    ans: 1
  },
  {
    q: "Tokenization is the process of",
    opts: [
      "Assigning POS tags",
      "Splitting text into units such as words or subwords",
      "Translating text into another language",
      "Compressing text"
    ],
    ans: 1
  },
  {
    q: "Why are standard corpora important for NLP research",
    opts: [
      "They slow down experiments",
      "They allow reproducible evaluation and fair comparison",
      "They remove the need for algorithms",
      "They replace all annotation"
    ],
    ans: 1
  },
  {
    q: "Minimum edit distance between two strings is defined as",
    opts: [
      "Maximum number of matching characters",
      "Minimum number of insertions, deletions and substitutions to transform one into the other",
      "Number of different characters divided by length",
      "Length of the longer string"
    ],
    ans: 1
  },
  {
    q: "In Levenshtein distance, which operations are allowed",
    opts: [
      "Insertion only",
      "Deletion only",
      "Insertion, deletion and substitution",
      "Swapping only"
    ],
    ans: 2
  },
  {
    q: "In spelling correction, candidate corrections for an input word are often chosen as words that",
    opts: [
      "Have maximal edit distance",
      "Have small edit distance in a lexicon",
      "Are shorter than the input",
      "Occur only once in corpus"
    ],
    ans: 1
  },
  {
    q: "Noisy channel spelling correction typically chooses the correction that",
    opts: [
      "Minimizes P(correction | observed)",
      "Maximizes P(observed | correction) only",
      "Maximizes P(correction) P(observed | correction)",
      "Maximizes edit distance"
    ],
    ans: 2
  },
  {
    q: "The dynamic programming table for minimum edit distance has size",
    opts: [
      "1 \u00d7 1",
      "m \u00d7 n where m, n are string lengths",
      "m + n",
      "2(m + n)"
    ],
    ans: 1
  },
  {
    q: "Which of these is a typical cost setting in basic Levenshtein distance",
    opts: [
      "All operations cost 0",
      "Insertion=1, deletion=1, substitution=1",
      "Insertion=2, deletion=2, substitution=0",
      "Only substitutions allowed with cost 2"
    ],
    ans: 1
  },
  {
    q: "Spelling correction models often combine edit distance with",
    opts: [
      "Random number generators",
      "Language models over words",
      "Image filters",
      "Hardware acceleration"
    ],
    ans: 1
  },
  {
    q: "A language model estimates",
    opts: [
      "P(image | label)",
      "P(sentence) or P(word sequence)",
      "P(class | features) only",
      "Edit distances"
    ],
    ans: 1
  },
  {
    q: "In a bigram language model, probability of a sentence is approximated as",
    opts: [
      "Product of unigram probabilities",
      "Product of P(w\u1d62 | w\u1d62\u208b\u2081)",
      "Sum of joint probabilities",
      "Product of P(w\u1d62 | entire history)"
    ],
    ans: 1
  },
  {
    q: "The main purpose of smoothing in n-gram models is to",
    opts: [
      "Increase sentence length",
      "Shift probability mass to unseen n-grams",
      "Remove stopwords",
      "Reduce vocabulary size"
    ],
    ans: 1
  },
  {
    q: "Which of the following is a simple smoothing method",
    opts: [
      "Gradient descent",
      "Add-one (Laplace) smoothing",
      "Beam search",
      "POS tagging"
    ],
    ans: 1
  },
  {
    q: "Backoff models",
    opts: [
      "Ignore lower order n-grams",
      "Use lower order n-grams when higher order counts are unreliable or zero",
      "Use only unigrams",
      "Require no training data"
    ],
    ans: 1
  },
  {
    q: "Perplexity of a language model is",
    opts: [
      "Inverse of accuracy",
      "Exponential of average negative log probability",
      "Number of out of vocabulary words",
      "Ratio of bigrams to unigrams"
    ],
    ans: 1
  },
  {
    q: "For a fixed test set, a better language model generally has",
    opts: [
      "Higher perplexity",
      "Lower perplexity",
      "Perplexity always equal to 1",
      "Perplexity equal to vocabulary size"
    ],
    ans: 1
  },
  {
    q: "In an HMM for POS tagging, hidden states correspond to",
    opts: [
      "Characters",
      "Tags such as Noun, Verb, Adjective",
      "Documents",
      "Languages"
    ],
    ans: 1
  },
  {
    q: "The emission probability in an HMM POS tagger is",
    opts: [
      "P(tag | previous tag)",
      "P(word | tag)",
      "P(tag | word) directly",
      "P(document | tag sequence)"
    ],
    ans: 1
  },
  {
    q: "The transition probability in a first-order HMM is typically",
    opts: [
      "P(tag\u1d62 | tag\u1d62\u208b\u2081)",
      "P(word\u1d62 | word\u1d62\u208b\u2081)",
      "P(tag\u1d62 | word\u1d62)",
      "P(word\u1d62 | tag\u1d62\u208a\u2081)"
    ],
    ans: 0
  },
  {
    q: "The Viterbi algorithm is used to",
    opts: [
      "Train HMM parameters from scratch",
      "Find the most likely sequence of hidden states",
      "Compute edit distance",
      "Generate random sentences"
    ],
    ans: 1
  },
  {
    q: "A tagset in POS tagging is",
    opts: [
      "A list of all words in corpus",
      "A set of all possible part-of-speech categories",
      "A set of training sentences only",
      "A set of bigrams"
    ],
    ans: 1
  },
  {
    q: "Which of the following is a typical challenge in POS tagging",
    opts: [
      "Ambiguous words that can have multiple tags",
      "Lack of corpora in any language",
      "Only numeric data",
      "Fixed sentence length"
    ],
    ans: 0
  },
  {
    q: "Accuracy of POS taggers on standard English corpora is usually around",
    opts: [
      "10\u201320 percent",
      "40\u201350 percent",
      "90\u201397 percent",
      "100 percent"
    ],
    ans: 2
  },
  {
    q: "A context-free grammar consists of terminals, nonterminals, start symbol and",
    opts: [
      "Probability tables only",
      "Production rules",
      "Training labels",
      "Hidden states"
    ],
    ans: 1
  },
  {
    q: "Which of the following is generated by a CFG",
    opts: [
      "Finite state automata only",
      "Parse trees for sentences",
      "Weight matrices",
      "Confusion matrices"
    ],
    ans: 1
  },
  {
    q: "In deterministic grammars, rules are typically",
    opts: [
      "Associated with probabilities",
      "Used with fixed choices and no uncertainty",
      "Learned only from data",
      "Defined only for bigrams"
    ],
    ans: 1
  },
  {
    q: "A probabilistic context-free grammar (PCFG) assigns",
    opts: [
      "Costs to terminals only",
      "Probabilities to each production rule",
      "Probabilities to sentence positions only",
      "Perplexity to the entire corpus"
    ],
    ans: 1
  },
  {
    q: "Which parsing algorithm uses dynamic programming over spans of the sentence",
    opts: [
      "Greedy left-to-right",
      "CYK (CKY) algorithm",
      "Gradient descent",
      "Beam search in HMMs"
    ],
    ans: 1
  },
  {
    q: "The main purpose of parsing in NLP is to",
    opts: [
      "Count characters",
      "Identify syntactic structure of sentences",
      "Remove stopwords",
      "Compress text"
    ],
    ans: 1
  },
  {
    q: "Constituency grammar analyses sentences in terms of",
    opts: [
      "Dependency arcs only",
      "Phrase constituents such as NP and VP",
      "Character n-grams",
      "POS tags alone"
    ],
    ans: 1
  },
  {
    q: "Semantic role labelling aims to identify",
    opts: [
      "Document topics",
      "Who did what to whom, when and where",
      "Sentence length",
      "Morphological roots"
    ],
    ans: 1
  },
  {
    q: "In a simple sentence \u201cThe student submitted the assignment yesterday\u201d, the Agent role is",
    opts: [
      "The student",
      "Submitted",
      "The assignment",
      "Yesterday"
    ],
    ans: 0
  },
  {
    q: "The Patient or Theme in that sentence is",
    opts: [
      "The student",
      "Submitted",
      "The assignment",
      "Yesterday"
    ],
    ans: 2
  },
  {
    q: "Vector space meaning representations (embeddings) map words or sentences to",
    opts: [
      "Trees",
      "Real-valued vectors in a high-dimensional space",
      "Images",
      "Hardware registers"
    ],
    ans: 1
  },
  {
    q: "Distributional semantics is often summarized as",
    opts: [
      "Words are independent",
      "You shall not use context",
      "You shall know a word by the company it keeps",
      "Words must be sorted alphabetically"
    ],
    ans: 2
  },
  {
    q: "Frame semantics focuses on",
    opts: [
      "Single isolated words only",
      "Background knowledge structures evoked by words and events",
      "Phonetic transcription",
      "Compression of texts"
    ],
    ans: 1
  },
  {
    q: "A major challenge in meaning representation is",
    opts: [
      "Handling only numeric tokens",
      "Ambiguity and context dependence of natural language",
      "Lack of corpora",
      "No available embeddings"
    ],
    ans: 1
  },
  {
    q: "Sentiment analysis typically classifies text into categories such as",
    opts: [
      "Past, present, future",
      "Positive, negative, neutral",
      "Long, medium, short",
      "Formal, informal"
    ],
    ans: 1
  },
  {
    q: "A common application of sentiment analysis is",
    opts: [
      "Machine translation",
      "Analyzing product reviews and social media opinions",
      "POS tagging",
      "Tokenization"
    ],
    ans: 1
  },
  {
    q: "A lexicon-based sentiment system mainly uses",
    opts: [
      "Manually or automatically built lists of positive and negative words",
      "Only deep neural networks",
      "Only grammar rules",
      "Only random scores"
    ],
    ans: 0
  },
  {
    q: "One challenge for sentiment analysis is",
    opts: [
      "Lack of numeric data",
      "Sarcasm and irony in user text",
      "Fixed sentence structure",
      "Small vocabulary size"
    ],
    ans: 1
  },
  {
    q: "In a supervised sentiment classifier, the input features may include",
    opts: [
      "Bag of words and n-grams",
      "Only audio signals",
      "IP addresses",
      "File sizes"
    ],
    ans: 0
  },
  {
    q: "When evaluating sentiment analysis, which metric is commonly used",
    opts: [
      "BLEU",
      "Perplexity",
      "Accuracy or F1-score",
      "Word error rate"
    ],
    ans: 2
  },
  {
    q: "A major difference between sentiment analysis and generic topic classification is that sentiment",
    opts: [
      "Ignores opinion words",
      "Focuses on polarity and attitude rather than subject domain",
      "Uses no labels",
      "Is unsupervised only"
    ],
    ans: 1
  },
  {
    q: "Text classification aims to",
    opts: [
      "Generate new text",
      "Assign predefined labels such as spam or not spam to documents",
      "Compute edit distance",
      "Parse sentences"
    ],
    ans: 1
  },
  {
    q: "In the bag-of-words model, documents are represented by",
    opts: [
      "Word order sequences",
      "Frequency vectors ignoring order",
      "Parse trees only",
      "Images"
    ],
    ans: 1
  },
  {
    q: "The TF in TF-IDF stands for",
    opts: [
      "Term frequency",
      "Text function",
      "Token form",
      "Target feature"
    ],
    ans: 0
  },
  {
    q: "The IDF in TF-IDF downweights",
    opts: [
      "Very rare terms",
      "Very frequent terms across documents",
      "Stopwords only",
      "All nouns"
    ],
    ans: 1
  },
  {
    q: "Which classifier is commonly used for baseline text classification",
    opts: [
      "Naive Bayes",
      "K-means",
      "DBSCAN",
      "PCA"
    ],
    ans: 0
  },
  {
    q: "Logistic regression for text classification models",
    opts: [
      "P(features)",
      "P(class | features)",
      "P(features | class) only",
      "P(word | previous word)"
    ],
    ans: 1
  },
  {
    q: "A common way to evaluate text classification performance is",
    opts: [
      "ROUGE",
      "Word error rate",
      "Accuracy, precision, recall and F1-score",
      "Edit distance"
    ],
    ans: 2
  },
  {
    q: "Temporal information extraction focuses on",
    opts: [
      "Identifying only locations",
      "Detecting time expressions and event ordering in text",
      "Compressing large corpora",
      "Translating numbers only"
    ],
    ans: 1
  },
  {
    q: "A time expression such as \u201cnext week\u201d is best described as",
    opts: [
      "Event mention",
      "Temporal expression requiring normalization",
      "Named entity person",
      "Stopword"
    ],
    ans: 1
  },
  {
    q: "Corpus-based methods generally rely on",
    opts: [
      "Manually written rules only",
      "Statistical patterns learned from large text collections",
      "Audio recordings",
      "Hardware counters"
    ],
    ans: 1
  },
  {
    q: "Collocation analysis is used to",
    opts: [
      "Discover words that co-occur more often than chance",
      "Remove punctuation",
      "Translate text",
      "Measure perplexity"
    ],
    ans: 0
  },
  {
    q: "A distributional semantics approach to corpus-based modelling assumes that",
    opts: [
      "Meaning can be inferred from patterns of co-occurrence in corpora",
      "Each word must be defined manually",
      "Syntax is irrelevant",
      "Only labelled data matters"
    ],
    ans: 0
  },
  {
    q: "Temporal ordering of events is important for tasks like",
    opts: [
      "Spell checking",
      "Timeline extraction and narrative understanding",
      "Tokenization",
      "POS tagging"
    ],
    ans: 1
  },
  {
    q: "A concordance tool in corpus linguistics shows",
    opts: [
      "Only frequency counts",
      "Key words with their surrounding context in many sentences",
      "Neural network weights",
      "Parse trees only"
    ],
    ans: 1
  },
  {
    q: "Information retrieval systems primarily return",
    opts: [
      "Exact numeric answers",
      "Ranked lists of documents or passages",
      "Source code",
      "Summaries only"
    ],
    ans: 1
  },
  {
    q: "In the vector space model, documents and queries are represented as",
    opts: [
      "Trees",
      "Real-valued vectors in a common space",
      "Audio signals",
      "Images"
    ],
    ans: 1
  },
  {
    q: "Cosine similarity between document and query vectors measures",
    opts: [
      "Angle between vectors",
      "Edit distance",
      "Number of stopwords",
      "Sentence length"
    ],
    ans: 0
  },
  {
    q: "Precision in IR is",
    opts: [
      "Relevant retrieved divided by total relevant documents",
      "Relevant retrieved divided by total retrieved documents",
      "Total documents divided by relevant documents",
      "1 \u2013 recall"
    ],
    ans: 1
  },
  {
    q: "Recall in IR is",
    opts: [
      "Relevant retrieved divided by total relevant documents",
      "Total retrieved divided by corpus size",
      "1 \u2013 precision",
      "Always equal to precision"
    ],
    ans: 0
  },
  {
    q: "Indexing in IR mainly involves",
    opts: [
      "Building data structures such as inverted indexes for fast retrieval",
      "Designing GUIs only",
      "Compressing images",
      "Parsing all sentences"
    ],
    ans: 0
  },
  {
    q: "Information extraction aims to",
    opts: [
      "Translate text",
      "Automatically pull structured facts from unstructured text",
      "Compress documents",
      "Remove stopwords"
    ],
    ans: 1
  },
  {
    q: "Named entity recognition identifies",
    opts: [
      "Only verbs",
      "Person, organisation, location and similar entities",
      "Stopwords",
      "HTML tags"
    ],
    ans: 1
  },
  {
    q: "Relation extraction typically outputs",
    opts: [
      "Document topics",
      "Triples such as (Entity1, Relation, Entity2)",
      "Only POS tags",
      "Random numbers"
    ],
    ans: 1
  },
  {
    q: "Dependency parses are useful in relation extraction because they",
    opts: [
      "Provide character level features",
      "Show grammatical relations between words",
      "Remove entities",
      "Reduce vocabulary"
    ],
    ans: 1
  },
  {
    q: "A knowledge graph is",
    opts: [
      "A graph of routers",
      "A structured network of entities and relations extracted from data",
      "A compression algorithm",
      "A POS tagger"
    ],
    ans: 1
  },
  {
    q: "An IE pipeline typically includes",
    opts: [
      "Tokenization, NER, parsing, relation extraction",
      "Compilation, linking, execution",
      "Image segmentation only",
      "None of these"
    ],
    ans: 0
  },
  {
    q: "Machine translation systems map",
    opts: [
      "Images to labels",
      "Text from one natural language to another",
      "Text to speech",
      "Speech to text only"
    ],
    ans: 1
  },
  {
    q: "Rule-based MT systems primarily rely on",
    opts: [
      "Manually written linguistic rules and dictionaries",
      "Neural networks only",
      "Random word substitution",
      "Image features"
    ],
    ans: 0
  },
  {
    q: "Phrase-based statistical MT uses",
    opts: [
      "Human translation only",
      "Probabilities of translating source phrases into target phrases",
      "Only character bigrams",
      "No corpus at all"
    ],
    ans: 1
  },
  {
    q: "Neural machine translation with encoder-decoder models estimates",
    opts: [
      "P(source | target) only",
      "P(target | source) directly",
      "Perplexity only",
      "Edit distance"
    ],
    ans: 1
  },
  {
    q: "Attention in neural MT allows the decoder to",
    opts: [
      "Ignore the source sentence",
      "Focus on different source positions when generating each target word",
      "Reduce vocabulary size",
      "Translate only short sentences"
    ],
    ans: 1
  },
  {
    q: "BLEU is mainly used to",
    opts: [
      "Train MT models",
      "Evaluate machine translation output against reference translations",
      "Compress translation memory",
      "Detect grammar errors"
    ],
    ans: 1
  },
  {
    q: "A question answering system differs from a search engine because it",
    opts: [
      "Returns only URLs",
      "Tries to return direct answers rather than just documents",
      "Ignores the query",
      "Works only offline"
    ],
    ans: 1
  },
  {
    q: "Factoid questions generally expect",
    opts: [
      "Long essays",
      "Lists of unrelated documents",
      "Short factual answers such as names or dates",
      "Images"
    ],
    ans: 2
  },
  {
    q: "In a classical QA pipeline, which step usually comes first",
    opts: [
      "Answer extraction",
      "Question analysis",
      "Indexing",
      "Evaluation"
    ],
    ans: 1
  },
  {
    q: "Reading comprehension QA assumes",
    opts: [
      "No passage is given",
      "A passage is provided that contains the answer",
      "Answer is always \u201cyes\u201d or \u201cno\u201d",
      "Only numeric answers"
    ],
    ans: 1
  },
  {
    q: "An open-domain QA system typically needs",
    opts: [
      "A large text collection such as Wikipedia",
      "Only a single small document",
      "Audio recordings",
      "Images only"
    ],
    ans: 0
  },
  {
    q: "Neural QA models often operate by",
    opts: [
      "Generating random answers",
      "Predicting answer spans within retrieved passages",
      "Ignoring context",
      "Using only rule-based heuristics"
    ],
    ans: 1
  },
  {
    q: "Extractive summarization works by",
    opts: [
      "Generating new sentences from scratch",
      "Selecting and concatenating existing sentences from the document",
      "Translating the document",
      "Counting words"
    ],
    ans: 1
  },
  {
    q: "Abstractive summarization aims to",
    opts: [
      "Copy sentences exactly",
      "Produce new paraphrased summary sentences",
      "Shorten words",
      "Remove stopwords only"
    ],
    ans: 1
  },
  {
    q: "TextRank is best described as",
    opts: [
      "A neural translation model",
      "A graph-based extractive summarization method",
      "A smoothing technique",
      "An evaluation metric"
    ],
    ans: 1
  },
  {
    q: "ROUGE is commonly used to",
    opts: [
      "Evaluate summaries by measuring overlap with reference summaries",
      "Train summarization models",
      "Compress documents",
      "Tag parts of speech"
    ],
    ans: 0
  },
  {
    q: "A key application of text summarization is",
    opts: [
      "Generating audio waveforms",
      "Producing short versions of news or research papers",
      "Parsing sentences",
      "Correcting spelling"
    ],
    ans: 1
  },
  {
    q: "One major challenge in abstractive summarization is",
    opts: [
      "Lack of neural models",
      "Risk of hallucinating content not present in the source",
      "Inability to handle any long documents at all",
      "Absence of any evaluation metrics"
    ],
    ans: 1
  },
  {
    q: "Which of the following is an example of a text normalization technique used in natural language processing?",
    opts: [
      "Stop word removal",
      "Lemmatization",
      "Stemming",
      "Tokenization"
    ],
    ans: 1
  },
  {
    q: "Which of the following is an example of a natural language processing application in the healthcare industry?",
    opts: [
      "Speech recognition for virtual assistants",
      "Sentiment analysis for social media",
      "Machine translation for international business",
      "Clinical text mining for electronic health records"
    ],
    ans: 3
  },
  {
    q: "Which of the following is an example of a sequence labeling task in natural language processing?",
    opts: [
      "Sentiment analysis",
      "Named entity recognition",
      "Text classification",
      "Language modeling"
    ],
    ans: 1
  },
  {
    q: "Which of the following is an example of a text generation task in natural language processing?",
    opts: [
      "Machine translation",
      "Named entity recognition",
      "Text summarization",
      "Chatbot response generation"
    ],
    ans: 3
  },
  {
    q: "N-grams are defined as the combination of N keywords together. How many bi-grams can be generated from the given sentence: Gandhiji is the father of our nation",
    opts: [
      "7",
      "6",
      "8",
      "9"
    ],
    ans: 1
  },
  {
    q: "Which of the following techniques can be used for the purpose of keyword normalization, the process of converting a keyword into its meaningful base form?",
    opts: [
      "Lemmatization",
      "Levenshtein distance",
      "Morphing",
      "Stemming"
    ],
    ans: 0
  },
  {
    q: "Which of the following areas where NLP can be useful?",
    opts: [
      "Automatic text summarization",
      "Automatic question answering systems",
      "Information retrieval",
      "All of the above"
    ],
    ans: 3
  },
  {
    q: "Which of the following is the recognized statement by the Maximum Matching algorithm (Greedy - forward pass only) for string thetabledownthere?",
    opts: [
      "the table down there",
      "theta bled own there",
      "both (a) and (b)",
      "None of the above"
    ],
    ans: 1
  },
  {
    q: "You have collected a data of about 10,000 rows of tweet text and no other information. You want to create a tweet classification model that categorizes each of the tweets in three buckets \u2013 positive, negative and neutral. Which of the following models can perform tweet classification with regards to context mentioned above?",
    opts: [
      "Na\u00efve Bayes",
      "Support Vector Machine",
      "Language model",
      "None of the above"
    ],
    ans: 3
  },
  {
    q: "Which of the following is Morphological Segmentation?",
    opts: [
      "Does Discourse Analysis",
      "Separate words into individual morphemes and recognize the class of the morphemes",
      "Is an extension of propositional logic",
      "None of these"
    ],
    ans: 1
  },
  {
    q: "NATURAL LANGUAGE PROCESSING is concerned with the interactions between computers and human languages.",
    opts: [
      "True",
      "False"
    ],
    ans: 0
  },
  {
    q: "Which of the following is Coreference Resolution?",
    opts: [
      "Anaphora Resolution",
      "Given a sentence or bigger chunk of text, and deciding which words (\u201cmentions\u201d) refer to the same objects (\u201centities\u201d).",
      "All of these",
      "None of these"
    ],
    ans: 1
  },
  {
    q: "Which of the following is the main challenge of Natural Processing Language",
    opts: [
      "Handling Ambiguity of Sentences",
      "Handling Tokenization",
      "Handling POS-Tagging",
      "All of these"
    ],
    ans: 0
  },
  {
    q: "Which of the following involves the key tasks of Natural Processing Language",
    opts: [
      "Automatic Summarization",
      "Discourse Analysis",
      "Machine Translation",
      "All of these"
    ],
    ans: 3
  },
  {
    q: "Modern NATURAL LANGUAGE PROCESSING algorithms are based on machine learning, specifically statistical Machine Learning.",
    opts: [
      "True",
      "False"
    ],
    ans: 0
  }
];
