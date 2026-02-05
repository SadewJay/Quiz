const quizData = [
            {
                question: "What does HTML stand for?",
                options: [
                    "Hyper Text Markup Language",
                    "High Tech Modern Language",
                    "Home Tool Markup Language",
                    "Hyperlinks and Text Markup Language"
                ],
                correct: 0
            },
            {
                question: "Which CSS property is used to change text color?",
                options: [
                    "text-color",
                    "font-color",
                    "color",
                    "text-style"
                ],
                correct: 2
            },
            {
                question: "What year was JavaScript created?",
                options: [
                    "1995",
                    "1999",
                    "2001",
                    "1992"
                ],
                correct: 0
            },
            {
                question: "Which company developed JavaScript?",
                options: [
                    "Microsoft",
                    "Netscape",
                    "Oracle",
                    "Sun Microsystems"
                ],
                correct: 1
            },
            {
                question: "What does CSS stand for?",
                options: [
                    "Creative Style Sheets",
                    "Cascading Style Sheets",
                    "Computer Style Sheets",
                    "Colorful Style Sheets"
                ],
                correct: 1
            }
        ];

        let currentQS = 0;
        let UserAns = new Array(quizData.length).fill(null);
        let timelft = 120;
        let timerin;

        function initquiz() {
            document.getElementById('totalQ').textContent = quizData.length;
            progressbar();
            displayQS(); //questiondisplay//
            Timer();
        }

        function progressbar() {
            const progressRow = document.getElementById('progressRow');
            progressRow.innerHTML = '';

            for (let pos = 0; pos < quizData.length; pos++) {
                const cell = document.createElement('td');
                cell.textContent = pos + 1;
                cell.onclick = () => jumpToQuestion(pos);
                cell.id = 'progress-' + pos;
                progressRow.appendChild(cell);
            }

            updateProgressBar();
        }

        function displayQS() {
            const q = quizData[currentQS];

            document.getElementById('qNum').textContent = currentQS + 1;
            document.getElementById('currentQ').textContent = currentQS + 1;
            document.getElementById('questionText').textContent = q.question;

            const optionsTable = document.getElementById('optionsTable');
            optionsTable.innerHTML = '';

            q.options.forEach((option, index) => {
                const row = document.createElement('tr');
                row.onclick = () => selectOption(index);
                if (UserAns[currentQS] === index) {
                    row.classList.add('selected');
                }

                const cell = document.createElement('td');
                cell.innerHTML = `<input type="radio" class="option-radio" ${UserAns[currentQS] === index ? 'checked' : ''}> ${option}`;
                row.appendChild(cell);
                optionsTable.appendChild(row);
            });

            updateButtons();
            updateProgressBar();
        }

        function selectOption(optionIndex) {
            UserAns[currentQS] = optionIndex;
            displayQS();
            updateAnsweredCount();
        }

        function nextQuestion() {
            if (currentQS < quizData.length - 1) {
                currentQS++;
                displayQS();
            }
        }

        function previousQuestion() {
            if (currentQS > 0) {
                currentQS--;
                displayQS();
            }
        }

        function jumpToQuestion(qIndex) {
            currentQS = qIndex;
            displayQS();
        }

        function updateButtons() {
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            const submitBtn = document.getElementById('submitBtn');

            prevBtn.disabled = currentQS === 0;

            if (currentQS === quizData.length - 1) {
                nextBtn.classList.add('hidden');
                submitBtn.classList.remove('hidden');
            } else {
                nextBtn.classList.remove('hidden');
                submitBtn.classList.add('hidden');
            }
        }

        function updateProgressBar() {
            for (let pos = 0; pos < quizData.length; pos++) {
                const cell = document.getElementById('progress-' + pos);
                cell.classList.remove('active', 'answered');

                if (pos === currentQS) {
                    cell.classList.add('active');
                } else if (UserAns[pos] !== null) {
                    cell.classList.add('answered');
                }
            }
        }

        function updateAnsweredCount() {
            const answered = UserAns.filter(a => a !== null).length;
            document.getElementById('answeredCount').textContent = answered;
        }

        function Timer() {
            timerin = setInterval(() => {
                timelft--;

                const minutes = Math.floor(timelft / 60);
                const seconds = timelft % 60;
                document.getElementById('timer').textContent =
                    `${minutes}:${seconds.toString().padStart(2, '0')}`;

                if (timelft <= 60) {
                    document.getElementById('timerBox').classList.add('warning');
                }

                if (timelft <= 0) {
                    clearInterval(timerin);
                    submitQuiz(true);
                }
            }, 1000);
        }

        function submitQuiz(Fsubmit = false) {
            if (!Fsubmit) {
                const notanswerdQS = [];
                UserAns.forEach((answer, index) => {
                    if (answer === null) {
                        notanswerdQS.push(index + 1);
                    }
                });

                if (notanswerdQS.length > 0) {
                    const questionWord = notanswerdQS.length === 1 ? 'question' : 'questions';
                    const questionNumbers = notanswerdQS.join(', ');
                    alert(`⚠️ Please answer all questions before submitting!\length\nUnanswered ${questionWord}: ${questionNumbers}\length\nTotal unanswered: ${notanswerdQS.length} of ${quizData.length}`);

                   
                    jumpToQuestion(notanswerdQS[0] - 1);
                    return;
                }
            }


            clearInterval(timerin);

            let correctCount = 0;
            for (let pos = 0; pos < quizData.length; pos++) {
                if (UserAns[pos] === quizData[pos].correct) {
                    correctCount++;
                }
            }

            const percentage = Math.round((correctCount / quizData.length) * 100);

            document.getElementById('quizSection').classList.add('hidden');
            document.getElementById('resultsSection').classList.remove('hidden');

            document.getElementById('scoreDisplay').textContent = percentage + '%';

            let message = '';
            if (percentage >= 80) {
                message = ' Excellent work!';
            } else if (percentage >= 60) {
                message = ' Good job!!';
            } else if (percentage >= 40) {
                message = ' Not bad!';
            } else {
                message = ' try again!';
            }
            document.getElementById('scoreMessage').textContent = message;

            const resultsTable = document.getElementById('resultsTable');
            resultsTable.innerHTML = `
                <tr>
                    <th>Q
                    <th>Question</th>
                    <th>Your Answer</th>
                    <th>Result</th>
                </tr>
            `;

            quizData.forEach((q, index) => {
                const row = document.createElement('tr');
                const isCorrect = UserAns[index] === q.correct;
                row.classList.add(isCorrect ? 'correct' : 'incorrect');

                const userAnswer = UserAns[index] !== null ? q.options[UserAns[index]] : 'Not Answered';
                const resultText = isCorrect ? '✅ Correct' : '❌ Wrong (Correct: ' + q.options[q.correct] + ')';

                row.innerHTML = `
                    <td><strong>${index + 1}</strong></td>
                    <td>${q.question}</td>
                    <td>${userAnswer}</td>
                    <td class="${isCorrect ? 'correct-text' : 'incorrect-text'}">${resultText}</td>
                `;

                resultsTable.appendChild(row);
            });
        }

        function retryQuiz() {
            location.reload();
        }

        window.onload = initquiz;