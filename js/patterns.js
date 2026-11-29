
// ============================================
// ACTIVITY 2: JAVASCRIPT DESIGN PATTERNS
// Factory Pattern and Singleton Pattern
// ============================================


// ============================================
// 1. FACTORY PATTERN LESSON
// ============================================

function renderFactoryLesson() {
    const container = document.getElementById('factoryLesson');
    if (!container) return;

    container.innerHTML = `
        <div class="lesson-section">
            <h3>🏭 JavaScript Factory Pattern</h3>
            <p class="subtitle">
                Learn how to create objects using a reusable factory function.
            </p>

            <div class="real-world-box">
                <strong>📖 Definition:</strong>
                <p>
                    The Factory Pattern is a creational design pattern that
                    provides a function or method for creating objects.
                    Instead of creating objects directly using object literals
                    every time, we use a factory function to produce objects
                    with a similar structure.
                </p>
            </div>

            <div class="real-world-box">
                <strong>🌍 Real-World Analogy:</strong>
                <p>
                    Think of a factory that produces different types of
                    vehicles. The factory follows the same production process,
                    but it can create a car, motorcycle, or truck depending
                    on the requested type.
                </p>
            </div>

            <h4 style="color:#0f3460;">🎯 Purpose of the Factory Pattern</h4>
            <ul style="line-height:1.9; color:#444; margin-left:22px;">
                <li>Creates objects using a reusable function.</li>
                <li>Reduces repeated object creation code.</li>
                <li>Keeps object creation organized.</li>
                <li>Makes it easier to create different object types.</li>
            </ul>
        </div>

        <div class="lesson-section">
            <h4 style="color:#0f3460;">💻 JavaScript Example</h4>
            <p>
                This example uses a factory function to create different
                student objects.
            </p>

            <div class="code-box">
                <span class="comment">// Factory Function</span><br>
                <span class="keyword">function</span>
                <span class="function">createStudent</span>(name, course) {<br>
                &nbsp;&nbsp;<span class="keyword">return</span> {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;name: name,<br>
                &nbsp;&nbsp;&nbsp;&nbsp;course: course,<br>
                &nbsp;&nbsp;&nbsp;&nbsp;introduce: <span class="keyword">function</span>() {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">return</span>
                <span class="string">"Hello! I am "</span> + <span class="keyword">this</span>.name;<br>
                &nbsp;&nbsp;&nbsp;&nbsp;}<br>
                &nbsp;&nbsp;};<br>
                }<br><br>

                <span class="comment">// Creating objects using the factory</span><br>
                <span class="keyword">const</span> student1 =
                <span class="function">createStudent</span>(<span class="string">"Claudin"</span>, <span class="string">"BSIT"</span>);<br>
                <span class="keyword">const</span> student2 =
                <span class="function">createStudent</span>(<span class="string">"Maria"</span>, <span class="string">"BSCS"</span>);<br><br>

                console.log(student1.introduce());<br>
                <span class="comment">// Output: Hello! I am Claudin</span><br><br>

                console.log(student2.course);<br>
                <span class="comment">// Output: BSCS</span>
            </div>

            <div class="real-world-box">
                <strong>🔎 Explanation:</strong>
                <p>
                    The createStudent() function is the factory. It creates
                    student objects with the same properties and method.
                    We can create multiple student objects by calling the
                    same function with different arguments.
                </p>
            </div>
        </div>

        <div class="lesson-section">
            <h4 style="color:#0f3460;">🧩 Factory Pattern with jQuery</h4>
            <p>
                We can combine the Factory Pattern with jQuery to display
                the objects created by the factory function on a web page.
            </p>

            <div style="background:#f8f9fa; padding:18px; border-radius:12px;">
                <div class="form-group">
                    <label for="factoryStudentName">Student Name</label>
                    <input type="text" id="factoryStudentName"
                        placeholder="Enter student name">
                </div>

                <div class="form-group">
                    <label for="factoryStudentCourse">Course</label>
                    <select id="factoryStudentCourse"
                        style="width:100%; padding:12px; border:2px solid #e0e0e0; border-radius:10px;">
                        <option value="BSIT">BSIT</option>
                        <option value="BSCS">BSCS</option>
                        <option value="BSEMC">BSEMC</option>
                    </select>
                </div>

                <button type="button" id="createStudentBtn"
                    class="btn-submit">
                    Create Student
                </button>

                <div id="factoryStudentOutput" style="margin-top:15px;"></div>
            </div>

            <div class="code-box">
                <span class="comment">// jQuery interaction</span><br>
                $("#createStudentBtn").on("click", function() {<br>
                &nbsp;&nbsp;const name = $("#factoryStudentName").val();<br>
                &nbsp;&nbsp;const course = $("#factoryStudentCourse").val();<br><br>

                &nbsp;&nbsp;const student = createStudent(name, course);<br><br>

                &nbsp;&nbsp;$("#factoryStudentOutput").append(<br>
                &nbsp;&nbsp;&nbsp;&nbsp;$("<div>").text(student.name + " - " + student.course)<br>
                &nbsp;&nbsp;);<br>
                });
            </div>

            <p style="color:#666; font-size:13px;">
                Try entering a student name and selecting a course.
                Click Create Student to generate a new student object.
            </p>
        </div>
    `;

    // Factory function: creates student objects
    function createStudent(name, course) {
        return {
            name: name,
            course: course,
            introduce: function() {
                return "Hello! I am " + this.name;
            }
        };
    }

    // jQuery interaction
    $("#createStudentBtn")
        .off("click.factory")
        .on("click.factory", function() {
            const name = $("#factoryStudentName").val().trim();
            const course = $("#factoryStudentCourse").val();

            if (!name) {
                alert("Please enter a student name.");
                return;
            }

            const student = createStudent(name, course);

            const card = $("<div>")
                .css({
                    background: "#e8f0fe",
                    padding: "12px",
                    marginTop: "10px",
                    borderRadius: "8px",
                    color: "#0f3460"
                });

            $("<strong>")
                .text(student.name)
                .appendTo(card);

            $("<p>")
                .text("Course: " + student.course)
                .appendTo(card);

            $("<p>")
                .text(student.introduce())
                .appendTo(card);

            $("#factoryStudentOutput").append(card);
            $("#factoryStudentName").val("");
        });
}

// ============================================
// ACTIVITY 2: FACTORY + SINGLETON PATTERN
// ============================================

function renderFactoryLesson() {
    const container = document.getElementById("factoryLesson");
    if (!container) return;

    container.innerHTML = `
        <section class="lesson-section">
            <h3>🏭 Factory Pattern</h3>
            <p class="subtitle">Create objects without directly calling their constructors.</p>

            <div class="pattern-info">
                <h4>📖 Definition</h4>
                <p>The <strong>Factory Pattern</strong> is a creational design pattern that provides a
                function or method for creating objects. Instead of creating each object manually,
                the factory decides which type of object to return.</p>
            </div>

            <div class="real-world-box">
                <strong>🌍 Real-world analogy:</strong>
                <p>Think of a factory that produces different products. You provide the product type,
                and the factory creates the correct product for you.</p>
            </div>

            <h4>How it works</h4>
            <ol class="pattern-steps">
                <li>The user selects an object type.</li>
                <li>The factory function receives that type.</li>
                <li>The factory creates and returns the matching object.</li>
            </ol>

            <h4>JavaScript Example</h4>
            <pre class="code-box"><code>function createUser(type, name) {
    if (type === "admin") {
        return { role: "Administrator", name: name };
    }

    if (type === "student") {
        return { role: "Student", name: name };
    }

    return { role: "Guest", name: name };
}

const user = createUser("student", "Alex");
console.log(user);</code></pre>

            <div class="pattern-demo">
                <h4>🧪 Try the Factory Pattern</h4>
                <p>Choose a user type and enter a name. The factory will create the object.</p>
                <div class="pattern-controls">
                    <label for="factoryUserType">User type</label>
                    <select id="factoryUserType">
                        <option value="student">Student</option>
                        <option value="admin">Administrator</option>
                        <option value="guest">Guest</option>
                    </select>

                    <label for="factoryUserName">Name</label>
                    <input id="factoryUserName" type="text" value="Alex" maxlength="40"
                           placeholder="Enter a name">
                    <button type="button" id="createFactoryUser" class="pattern-button">
                        Create User
                    </button>
                </div>
                <div id="factoryOutput" class="pattern-output" aria-live="polite">
                    Your created object will appear here.
                </div>
            </div>

            <div class="jquery-explainer">
                <h4>🔍 Where jQuery is used</h4>
                <p>This lesson uses jQuery to read the selected user type and name, listen for the
                Create User button click, and display the returned object on the page.</p>
                <pre class="code-box"><code>$("#createFactoryUser").on("click", function () {
    const type = $("#factoryUserType").val();
    const name = $("#factoryUserName").val();
    const user = createUser(type, name);
    $("#factoryOutput").text(JSON.stringify(user, null, 2));
});</code></pre>
            </div>
        </section>
    `;

    // Factory function: creates different user objects based on the requested type.
    function createUser(type, name) {
        const cleanName = name.trim() || "Unnamed User";

        const userTypes = {
            admin: "Administrator",
            student: "Student",
            guest: "Guest"
        };

        return {
            role: userTypes[type] || "Guest",
            name: cleanName
        };
    }

    // jQuery interaction for the Factory Pattern lesson.
    if (window.jQuery) {
        $("#createFactoryUser").off("click.factory").on("click.factory", function () {
            const type = $("#factoryUserType").val();
            const name = $("#factoryUserName").val();
            const user = createUser(type, name);

            $("#factoryOutput").text(JSON.stringify(user, null, 2));
        });
    } else {
        container.querySelector("#factoryOutput").textContent =
            "jQuery did not load. Check the jQuery script tag in dashboard.html.";
    }
}


function renderSingletonLesson() {
    const container = document.getElementById("singletonLesson");
    if (!container) return;

    container.innerHTML = `
        <section class="lesson-section">
            <h3>🔒 Singleton Pattern</h3>
            <p class="subtitle">Make sure a class or module has only one shared instance.</p>

            <div class="pattern-info">
                <h4>📖 Definition</h4>
                <p>The <strong>Singleton Pattern</strong> is a creational design pattern that restricts
                an object to one instance and provides a shared way to access that instance.
                Every part of the application that requests it receives the same object.</p>
            </div>

            <div class="real-world-box">
                <strong>🌍 Real-world analogy:</strong>
                <p>Think of one shared settings panel for an application. Different parts of the
                application use the same settings instead of creating separate copies.</p>
            </div>

            <h4>How it works</h4>
            <ol class="pattern-steps">
                <li>The Singleton checks whether its instance already exists.</li>
                <li>If it does not exist, it creates the instance.</li>
                <li>If it already exists, it returns the existing instance.</li>
            </ol>

            <h4>JavaScript Example</h4>
            <pre class="code-box"><code>const AppSettings = (function () {
    let instance;

    function createInstance() {
        return { theme: "light", language: "English" };
    }

    return {
        getInstance: function () {
            if (!instance) {
                instance = createInstance();
            }
            return instance;
        }
    };
})();

const settingsA = AppSettings.getInstance();
const settingsB = AppSettings.getInstance();

console.log(settingsA === settingsB); // true</code></pre>

            <div class="pattern-demo">
                <h4>🧪 Try the Singleton Pattern</h4>
                <p>Change the shared application settings, then request the instance again.
                Both requests should refer to the same object.</p>

                <div class="pattern-controls">
                    <label for="singletonTheme">Choose theme</label>
                    <select id="singletonTheme">
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                    </select>

                    <label for="singletonLanguage">Choose language</label>
                    <select id="singletonLanguage">
                        <option value="English">English</option>
                        <option value="Filipino">Filipino</option>
                        <option value="Cebuano">Cebuano</option>
                    </select>

                    <button type="button" id="saveSingletonSettings" class="pattern-button">
                        Update Shared Settings
                    </button>
                    <button type="button" id="checkSingletonInstance" class="pattern-button secondary">
                        Request Instance Again
                    </button>
                </div>

                <div id="singletonOutput" class="pattern-output" aria-live="polite">
                    Current shared settings will appear here.
                </div>
            </div>

            <div class="jquery-explainer">
                <h4>🔍 Where jQuery is used</h4>
                <p>This lesson uses jQuery to get the selected settings, handle button clicks,
                and update the displayed result.</p>
                <pre class="code-box"><code>$("#saveSingletonSettings").on("click", function () {
    const settings = AppSettings.getInstance();
    settings.theme = $("#singletonTheme").val();
    settings.language = $("#singletonLanguage").val();
    $("#singletonOutput").text(JSON.stringify(settings, null, 2));
});</code></pre>
            </div>
        </section>
    `;

    // Singleton: this IIFE creates one shared settings object.
    const AppSettings = (function () {
        let instance;

        function createInstance() {
            return {
                theme: "light",
                language: "English"
            };
        }

        return {
            getInstance: function () {
                if (!instance) {
                    instance = createInstance();
                }
                return instance;
            }
        };
    })();

    // jQuery interactions for the Singleton Pattern lesson.
    if (window.jQuery) {
        const output = $("#singletonOutput");

        function displaySettings(message) {
            const settings = AppSettings.getInstance();
            output.text(
                message + "\n" +
                JSON.stringify(settings, null, 2)
            );
        }

        $("#saveSingletonSettings").off("click.singleton").on("click.singleton", function () {
            const settings = AppSettings.getInstance();
            settings.theme = $("#singletonTheme").val();
            settings.language = $("#singletonLanguage").val();

            displaySettings("Shared settings updated:");
        });

        $("#checkSingletonInstance").off("click.singleton").on("click.singleton", function () {
            const firstReference = AppSettings.getInstance();
            const secondReference = AppSettings.getInstance();
            const sameInstance = firstReference === secondReference;

            displaySettings(
                "Same instance returned twice: " + sameInstance
            );
        });

        displaySettings("Initial shared settings:");
    } else {
        container.querySelector("#singletonOutput").textContent =
            "jQuery did not load. Check the jQuery script tag in dashboard.html.";
    }
}

console.log("✅ Factory and Singleton lessons loaded!");
