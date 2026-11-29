// ============================================
// Variables, Objects, Arrays, Functions
// ============================================

// ============================================
// 1. VARIABLES LESSON
// ============================================

function renderVariablesLesson() {
    const container = document.getElementById('variablesLesson');
    if (!container) return;
    
    container.innerHTML = `
        <!-- ===== INTRODUCTION ===== -->
        <div class="lesson-section">
            <h3>🔤 JavaScript Variables</h3>
            <p class="subtitle">Learn how to store and manage data in JavaScript</p>
            
            <div style="background: #f8f9fa; padding: 15px 20px; border-radius: 12px; margin: 10px 0;">
                <h4 style="color: #0f3460;">📖 Definition</h4>
                <p style="color: #444; font-size: 15px; line-height: 1.6;">
                    A <strong>variable</strong> is a container that stores data values. It acts like a labeled box 
                    where you can put different types of information and retrieve it later using the label name.
                </p>
            </div>
            
            <div class="real-world-box">
                <strong>🌍 Real World Analogy:</strong>
                <p>Think of variables like <strong>labeled storage boxes</strong> in a warehouse. 
                Just as you use boxes to store different items (books, tools, toys) and label them for easy identification, 
                variables store different types of data (numbers, text, lists) with names so you can easily access 
                and use them later.</p>
            </div>
        </div>
        
        <!-- ===== TYPES OF VARIABLES ===== -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">📋 Types of Variables</h4>
            
            <!-- LET -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">1. let</h5>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like a <strong>whiteboard</strong> where you can write and erase information 
                    as it changes. Your daily schedule changes, so you update it regularly.</span>
                </div>
                <p style="color: #666; margin: 8px 0;">Can be reassigned. Use for values that change.</p>
                <div class="code-box">
                    <span class="comment">// let can be reassigned</span><br>
                    <span class="keyword">let</span> <span class="variable">age</span> = <span class="number">20</span>;<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">age</span>); <span class="comment">// Output: 20</span><br><br>
                    <span class="variable">age</span> = <span class="number">21</span>;<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">age</span>); <span class="comment">// Output: 21</span>
                </div>
            </div>
            
            <!-- CONST -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">2. const</h5>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like a <strong>tattoo</strong> or a <strong>birth certificate</strong> 
                    that never changes. Your birth date stays constant throughout your life.</span>
                </div>
                <p style="color: #666; margin: 8px 0;">Cannot be reassigned. Use for values that stay constant.</p>
                <div class="code-box">
                    <span class="comment">// const cannot be reassigned</span><br>
                    <span class="keyword">const</span> <span class="variable">PI</span> = <span class="number">3.14159</span>;<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">PI</span>); <span class="comment">// Output: 3.14159</span><br><br>
                    <span class="comment">// PI = 3.14; // ❌ TypeError</span>
                </div>
            </div>
            
            <!-- VAR -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #dc3545;">
                <h5 style="color: #dc3545; font-size: 17px;">3. var <span style="font-size:12px; color:#888; font-weight:400;">(Old Way - Avoid)</span></h5>
                <div style="background: #f8f9fa; padding: 12px 16px; border-radius: 8px; margin: 8px 0; border: 1px solid #f5c6cb;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like an <strong>old filing system</strong> that worked in the past but 
                    has been replaced by more organized systems.</span>
                </div>
                <p style="color: #666; margin: 8px 0;">Old way. Avoid using in modern JavaScript.</p>
                <div class="code-box">
                    <span class="keyword">var</span> <span class="variable">old</span> = <span class="string">"legacy code"</span>;<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">old</span>); <span class="comment">// Output: "legacy code"</span>
                </div>
            </div>
        </div>
        
        <!-- ===== DATA TYPES ===== -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">📊 Data Types</h4>
            
            <div style="background: #f8f9fa; padding: 15px 20px; border-radius: 12px; margin: 10px 0;">
                <h5 style="color: #0f3460;">📖 Definition</h5>
                <p style="color: #444; font-size: 15px; line-height: 1.6;">
                    A <strong>data type</strong> defines the kind of data that a variable can store. 
                    JavaScript is a <strong>dynamically typed</strong> language.
                </p>
            </div>
            
            <div class="real-world-box">
                <strong>🌍 Real World Analogy:</strong>
                <p>Data types are like <strong>different types of containers</strong>:</p>
                <ul style="color: #444; font-size: 14px; line-height: 1.8; margin-left: 20px;">
                    <li><strong>String</strong> = A name tag with text</li>
                    <li><strong>Number</strong> = A measuring scale</li>
                    <li><strong>Boolean</strong> = A light switch (ON/OFF)</li>
                    <li><strong>Array</strong> = A bookshelf with multiple books</li>
                    <li><strong>Object</strong> = A filing cabinet with labeled folders</li>
                    <li><strong>Undefined</strong> = An empty box with no label</li>
                    <li><strong>Null</strong> = An intentionally empty box</li>
                </ul>
            </div>
            
            <!-- Data Types Grid -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 15px 0;">
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; border-top: 3px solid #0f3460;">
                    <h5 style="color: #0f3460;">📝 String</h5>
                    <p style="font-size: 13px; color: #666;">Text data. Uses quotes.</p>
                    <div class="code-box" style="font-size: 12px; padding: 12px;">
                        <span class="keyword">let</span> <span class="variable">message</span> = <span class="string">"Hello World"</span>;<br>
                        <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">message</span>);<br>
                        <span class="comment">// Output: Hello World</span>
                    </div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; border-top: 3px solid #0f3460;">
                    <h5 style="color: #0f3460;">🔢 Number</h5>
                    <p style="font-size: 13px; color: #666;">Numeric values (integers and decimals).</p>
                    <div class="code-box" style="font-size: 12px; padding: 12px;">
                        <span class="keyword">let</span> <span class="variable">age</span> = <span class="number">25</span>;<br>
                        <span class="keyword">let</span> <span class="variable">price</span> = <span class="number">99.99</span>;<br>
                        <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">age</span>); <span class="comment">// Output: 25</span>
                    </div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; border-top: 3px solid #0f3460;">
                    <h5 style="color: #0f3460;">⚡ Boolean</h5>
                    <p style="font-size: 13px; color: #666;">True or false values.</p>
                    <div class="code-box" style="font-size: 12px; padding: 12px;">
                        <span class="keyword">let</span> <span class="variable">isStudent</span> = <span class="keyword">true</span>;<br>
                        <span class="keyword">let</span> <span class="variable">isEnrolled</span> = <span class="keyword">false</span>;<br>
                        <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">isStudent</span>); <span class="comment">// Output: true</span>
                    </div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; border-top: 3px solid #0f3460;">
                    <h5 style="color: #0f3460;">🗂️ Array</h5>
                    <p style="font-size: 13px; color: #666;">Stores multiple values.</p>
                    <div class="code-box" style="font-size: 12px; padding: 12px;">
                        <span class="keyword">let</span> <span class="variable">subjects</span> = [<span class="string">"JS"</span>, <span class="string">"HTML"</span>, <span class="string">"CSS"</span>];<br>
                        <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">subjects</span>[<span class="number">0</span>]); <span class="comment">// Output: "JS"</span>
                    </div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; border-top: 3px solid #0f3460;">
                    <h5 style="color: #0f3460;">📦 Object</h5>
                    <p style="font-size: 13px; color: #666;">Key-value pairs storing related data.</p>
                    <div class="code-box" style="font-size: 12px; padding: 12px;">
                        <span class="keyword">let</span> <span class="variable">student</span> = {<span class="variable">name</span>: <span class="string">"Claudin"</span>, <span class="variable">age</span>: <span class="number">20</span>};<br>
                        <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">student</span>.<span class="variable">name</span>); <span class="comment">// Output: "Claudin"</span>
                    </div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; border-top: 3px solid #ffc107;">
                    <h5 style="color: #856404;">❓ Undefined</h5>
                    <p style="font-size: 13px; color: #666;">Declared but not assigned a value.</p>
                    <div class="code-box" style="font-size: 12px; padding: 12px;">
                        <span class="keyword">let</span> <span class="variable">x</span>;<br>
                        <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">x</span>); <span class="comment">// Output: undefined</span>
                    </div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; border-top: 3px solid #ffc107;">
                    <h5 style="color: #856404;">🚫 Null</h5>
                    <p style="font-size: 13px; color: #666;">Intentionally empty value.</p>
                    <div class="code-box" style="font-size: 12px; padding: 12px;">
                        <span class="keyword">let</span> <span class="variable">emptyBox</span> = <span class="keyword">null</span>;<br>
                        <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">emptyBox</span>); <span class="comment">// Output: null</span>
                    </div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; border-top: 3px solid #6c757d;">
                    <h5 style="color: #6c757d;">🔑 Symbol (ES6)</h5>
                    <p style="font-size: 13px; color: #666;">Unique and immutable value.</p>
                    <div class="code-box" style="font-size: 12px; padding: 12px;">
                        <span class="keyword">let</span> <span class="variable">sym</span> = <span class="function">Symbol</span>(<span class="string">"id"</span>);<br>
                        <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">sym</span>); <span class="comment">// Output: Symbol(id)</span>
                    </div>
                </div>
                
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; border-top: 3px solid #6c757d;">
                    <h5 style="color: #6c757d;">🔢 BigInt (ES2020)</h5>
                    <p style="font-size: 13px; color: #666;">For very large numbers.</p>
                    <div class="code-box" style="font-size: 12px; padding: 12px;">
                        <span class="keyword">let</span> <span class="variable">bigNumber</span> = <span class="number">9007199254740991n</span>;<br>
                        <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">bigNumber</span>); <span class="comment">// Output: 9007199254740991n</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}


// ============================================
// 2. OBJECTS LESSON
// ============================================

function renderObjectsLesson() {
    const container = document.getElementById('objectsLesson');
    if (!container) return;
    
    container.innerHTML = `
        <div class="lesson-section">
            <h3>📦 JavaScript Objects</h3>
            <p class="subtitle">Structure real-world data using objects</p>
            
            <div style="background: #f8f9fa; padding: 15px 20px; border-radius: 12px; margin: 10px 0;">
                <h4 style="color: #0f3460;">📖 Definition</h4>
                <p style="color: #444; font-size: 15px; line-height: 1.6;">
                    An <strong>object</strong> is a collection of related data and functions, stored as 
                    <strong>key-value pairs</strong> (properties) and <strong>methods</strong> (functions inside objects).
                </p>
            </div>
            
            <div class="real-world-box">
                <strong>🌍 Real World Analogy:</strong>
                <p>Objects are like <strong>a person's profile</strong>. Just as a person has a name, age, 
                and address stored together as a complete profile, objects store related data in one organized unit.</p>
            </div>
        </div>
        
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">📋 Object Structure</h4>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 10px 0;">
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px;">
                    <h5 style="color: #0f3460;">📊 Properties</h5>
                    <p style="font-size: 13px; color: #666;">Key-value pairs storing data.</p>
                    <div class="code-box" style="font-size: 12px; padding: 12px;">
                        <span class="variable">name</span>: <span class="string">"Claudin Delima"</span><br>
                        <span class="variable">age</span>: <span class="number">20</span><br>
                        <span class="variable">course</span>: <span class="string">"BSIT"</span>
                    </div>
                </div>
                <div style="background: #f8f9fa; padding: 15px; border-radius: 12px;">
                    <h5 style="color: #0f3460;">⚡ Methods</h5>
                    <p style="font-size: 13px; color: #666;">Functions inside objects.</p>
                    <div class="code-box" style="font-size: 12px; padding: 12px;">
                        <span class="variable">getInfo</span>: <span class="keyword">function</span>() {<br>
                        &nbsp;&nbsp;<span class="keyword">return</span> <span class="keyword">this</span>.<span class="variable">name</span>;<br>
                        }
                    </div>
                </div>
            </div>
        </div>
        
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">💻 Sample Code</h4>
            <div class="code-box">
                <span class="comment">// Creating an object</span><br>
                <span class="keyword">const</span> <span class="variable">student</span> = {<br>
                &nbsp;&nbsp;<span class="variable">name</span>: <span class="string">"Claudin Delima"</span>,<br>
                &nbsp;&nbsp;<span class="variable">course</span>: <span class="string">"BSIT"</span>,<br>
                &nbsp;&nbsp;<span class="variable">year</span>: <span class="number">4</span>,<br>
                &nbsp;&nbsp;<span class="variable">subjects</span>: [<span class="string">"AP6t"</span>, <span class="string">"Peelec"</span>],<br>
                &nbsp;&nbsp;<span class="variable">isEnrolled</span>: <span class="keyword">true</span>,<br>
                &nbsp;&nbsp;<span class="variable">getFullInfo</span>: <span class="keyword">function</span>() {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">return</span> <span class="keyword">this</span>.<span class="variable">name</span> + <span class="string">" is a "</span> + <span class="keyword">this</span>.<span class="variable">year</span> + <span class="string">"th year "</span> + <span class="keyword">this</span>.<span class="variable">course</span> + <span class="string">" student."</span>;<br>
                &nbsp;&nbsp;}<br>
                };<br><br>
                
                <span class="comment">// Accessing object properties</span><br>
                <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">student</span>.<span class="variable">name</span>); <span class="comment">// Output: "Claudin Delima"</span><br>
                <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">student</span>.<span class="function">getFullInfo</span>()); <span class="comment">// Output: "Claudin Delima is a 4th year BSIT student."</span>
            </div>
        </div>
    `;
}


// ============================================
// 3. ARRAYS LESSON
// ============================================

function renderArraysLesson() {
    const container = document.getElementById('arraysLesson');
    if (!container) return;
    
    container.innerHTML = `
        <!-- ===== INTRODUCTION ===== -->
        <div class="lesson-section">
            <h3>🗂️ JavaScript Arrays</h3>
            <p class="subtitle">Handle collections of data with arrays</p>
            
            <div style="background: #f8f9fa; padding: 15px 20px; border-radius: 12px; margin: 10px 0;">
                <h4 style="color: #0f3460;">📖 Definition</h4>
                <p style="color: #444; font-size: 15px; line-height: 1.6;">
                    An <strong>array</strong> is a special type of object that stores a collection of multiple 
                    values in a single variable. Elements are accessed by their <strong>index</strong> (starting from 0).
                </p>
            </div>
            
            <div class="real-world-box">
                <strong>🌍 Real World Analogy:</strong>
                <p>Arrays are like <strong>a numbered list</strong> or <strong>a shopping list</strong>. 
                Items are stored in positions (0, 1, 2...) for easy access and management. 
                You can add items, remove items, or check what's at a specific position.</p>
            </div>
        </div>
        
        <!-- ===== TYPES OF ARRAYS ===== -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">📋 Types of Arrays</h4>
            
            <!-- String Array -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">1. String Array</h5>
                <p style="color: #666; margin: 5px 0;">
                    <strong>Definition:</strong> An array that stores multiple string values (text).
                </p>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like a <strong>list of names</strong> on a class roster or 
                    a <strong>shopping list</strong> with items like "Milk", "Eggs", "Bread".</span>
                </div>
                <div class="code-box" style="font-size: 12px; padding: 12px;">
                    <span class="comment">// String Array Example</span><br>
                    <span class="keyword">let</span> <span class="variable">names</span> = [<span class="string">"Claudin"</span>, <span class="string">"Maria"</span>, <span class="string">"Juan"</span>, <span class="string">"Ana"</span>];<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">names</span>[<span class="number">0</span>]); <span class="comment">// Output: "Claudin"</span><br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">names</span>); <span class="comment">// Output: ["Claudin", "Maria", "Juan", "Ana"]</span>
                </div>
            </div>
            
            <!-- One-Dimensional Array -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">2. One-Dimensional Array</h5>
                <p style="color: #666; margin: 5px 0;">
                    <strong>Definition:</strong> A single-level array where elements are accessed with one index.
                </p>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like a <strong>single row</strong> of seats in a theater or 
                    a <strong>single column</strong> of items on a shelf.</span>
                </div>
                <div class="code-box" style="font-size: 12px; padding: 12px;">
                    <span class="comment">// One-Dimensional Array Example</span><br>
                    <span class="keyword">let</span> <span class="variable">subjects</span> = [<span class="string">"JavaScript"</span>, <span class="string">"HTML"</span>, <span class="string">"CSS"</span>, <span class="string">"Database"</span>];<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">subjects</span>[<span class="number">2</span>]); <span class="comment">// Output: "CSS"</span><br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">subjects</span>.<span class="variable">length</span>); <span class="comment">// Output: 4</span>
                </div>
            </div>
            
            <!-- Multi-Dimensional Array -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">3. Multi-Dimensional Array</h5>
                <p style="color: #666; margin: 5px 0;">
                    <strong>Definition:</strong> An array that contains other arrays (nested arrays). 
                    Accessed with multiple indices.
                </p>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like a <strong>grid</strong> or <strong>table</strong> with rows and columns, 
                    such as a spreadsheet or a seating chart with multiple rows and columns.</span>
                </div>
                <div class="code-box" style="font-size: 12px; padding: 12px;">
                    <span class="comment">// Multi-Dimensional Array Example</span><br>
                    <span class="keyword">let</span> <span class="variable">matrix</span> = [<br>
                    &nbsp;&nbsp;[<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>],<br>
                    &nbsp;&nbsp;[<span class="number">4</span>, <span class="number">5</span>, <span class="number">6</span>],<br>
                    &nbsp;&nbsp;[<span class="number">7</span>, <span class="number">8</span>, <span class="number">9</span>]<br>
                    ];<br><br>
                    <span class="comment">// Accessing values in multi-dimensional array</span><br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">matrix</span>[<span class="number">0</span>][<span class="number">0</span>]); <span class="comment">// Output: 1 (row 0, col 0)</span><br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">matrix</span>[<span class="number">1</span>][<span class="number">2</span>]); <span class="comment">// Output: 6 (row 1, col 2)</span><br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">matrix</span>[<span class="number">2</span>][<span class="number">0</span>]); <span class="comment">// Output: 7 (row 2, col 0)</span><br><br>
                    
                    <span class="comment">// Example: Student Grades (rows = students, columns = subjects)</span><br>
                    <span class="keyword">let</span> <span class="variable">studentGrades</span> = [<br>
                    &nbsp;&nbsp;[<span class="number">85</span>, <span class="number">90</span>, <span class="number">78</span>], <span class="comment">// Student 1</span><br>
                    &nbsp;&nbsp;[<span class="number">92</span>, <span class="number">88</span>, <span class="number">95</span>], <span class="comment">// Student 2</span><br>
                    &nbsp;&nbsp;[<span class="number">76</span>, <span class="number">82</span>, <span class="number">79</span>]  <span class="comment">// Student 3</span><br>
                    ];<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">studentGrades</span>[<span class="number">0</span>][<span class="number">1</span>]); <span class="comment">// Output: 90 (Student 1, Subject 2)</span>
                </div>
            </div>
            
            <!-- Uint32Array -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">4. Uint32Array</h5>
                <p style="color: #666; margin: 5px 0;">
                    <strong>Definition:</strong> A typed array that represents an array of 32-bit unsigned integers. 
                    Part of JavaScript's Typed Arrays for binary data.
                </p>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like a <strong>digital counter</strong> or <strong>machine code</strong> 
                    used in computer graphics, audio processing, or when working with raw binary data.</span>
                </div>
                <div class="code-box" style="font-size: 12px; padding: 12px;">
                    <span class="comment">// Uint32Array Example - Typed Array for 32-bit unsigned integers</span><br>
                    <span class="keyword">let</span> <span class="variable">uintArray</span> = <span class="keyword">new</span> <span class="function">Uint32Array</span>([<span class="number">10</span>, <span class="number">20</span>, <span class="number">30</span>, <span class="number">40</span>]);<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">uintArray</span>); <span class="comment">// Output: Uint32Array(4) [10, 20, 30, 40]</span><br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">uintArray</span>[<span class="number">2</span>]); <span class="comment">// Output: 30</span><br><br>
                    
                    <span class="comment">// Creating Uint32Array with length</span><br>
                    <span class="keyword">let</span> <span class="variable">emptyUint</span> = <span class="keyword">new</span> <span class="function">Uint32Array</span>(<span class="number">5</span>); <span class="comment">// Creates array of 5 zeros</span><br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">emptyUint</span>); <span class="comment">// Output: Uint32Array(5) [0, 0, 0, 0, 0]</span><br><br>
                    
                    <span class="comment">// Setting values</span><br>
                    <span class="variable">uintArray</span>[<span class="number">1</span>] = <span class="number">100</span>;<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">uintArray</span>); <span class="comment">// Output: Uint32Array(4) [10, 100, 30, 40]</span>
                </div>
            </div>
        </div>
    `;
}


// ============================================
// 4. FUNCTIONS LESSON
// ============================================

function renderFunctionsLesson() {
    const container = document.getElementById('functionsLesson');
    if (!container) return;
    
    container.innerHTML = `
        <!-- ===== INTRODUCTION ===== -->
        <div class="lesson-section">
            <h3>⚡ JavaScript Functions</h3>
            <p class="subtitle">Create reusable blocks of code</p>
            
            <div style="background: #f8f9fa; padding: 15px 20px; border-radius: 12px; margin: 10px 0;">
                <h4 style="color: #0f3460;">📖 Definition</h4>
                <p style="color: #444; font-size: 15px; line-height: 1.6;">
                    A <strong>function</strong> is a reusable block of code that performs a specific task. 
                    Functions take inputs (parameters), process them, and return an output.
                </p>
            </div>
            
            <div class="real-world-box">
                <strong>🌍 Real World Analogy:</strong>
                <p>Functions are like <strong>a recipe</strong> or <strong>a vending machine</strong>. 
                You put in ingredients (inputs), the machine processes them, and gives you a product (output). 
                Once defined, you can use them over and over again.</p>
            </div>
        </div>
        
        <!-- ===== TYPES OF FUNCTIONS ===== -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">📋 Ways to Create Functions in JavaScript</h4>
            
            <!-- 1. Function Declaration -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">1. Function Declaration</h5>
                <p style="color: #666; margin: 5px 0;">
                    <strong>Definition:</strong> The traditional way to define a function using the <code>function</code> keyword. 
                    Can be called before it's defined (hoisting).
                </p>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like a <strong>company policy</strong> that's defined at the start and 
                    available throughout the organization. You can refer to it anytime.</span>
                </div>
                <div class="code-box" style="font-size: 12px; padding: 12px;">
                    <span class="comment">// Function Declaration</span><br>
                    <span class="keyword">function</span> <span class="function">greet</span>() {<br>
                    &nbsp;&nbsp;<span class="variable">console</span>.<span class="function">log</span>(<span class="string">"Hello! Welcome to JavaScript!"</span>);<br>
                    }<br><br>
                    
                    <span class="comment">// Calling the function</span><br>
                    <span class="function">greet</span>(); <span class="comment">// Output: Hello! Welcome to JavaScript!</span>
                </div>
            </div>
            
            <!-- 2. Function Expression -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">2. Function Expression</h5>
                <p style="color: #666; margin: 5px 0;">
                    <strong>Definition:</strong> A function stored in a variable. The function is assigned to a variable 
                    and can be called using that variable name.
                </p>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like a <strong>custom recipe</strong> that you write on a note and 
                    attach to your fridge. You need to read it first before you can use it.</span>
                </div>
                <div class="code-box" style="font-size: 12px; padding: 12px;">
                    <span class="comment">// Function Expression</span><br>
                    <span class="keyword">const</span> <span class="variable">greet</span> = <span class="keyword">function</span>() {<br>
                    &nbsp;&nbsp;<span class="variable">console</span>.<span class="function">log</span>(<span class="string">"Helloww Daeee!"</span>);<br>
                    };<br><br>
                    
                    <span class="comment">// Calling the function</span><br>
                    <span class="variable">greet</span>(); <span class="comment">// Output: Helloww Daeee!</span>
                </div>
            </div>
            
            <!-- 3. Arrow Function -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">3. Arrow Function (ES6)</h5>
                <p style="color: #666; margin: 5px 0;">
                    <strong>Definition:</strong> A shorter, modern syntax for writing functions using the <code>=></code> 
                    (arrow) notation. No <code>function</code> keyword needed.
                </p>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like <strong>texting with emojis</strong> - shorter and quicker than 
                    writing full sentences. Gets the message across with less typing.</span>
                </div>
                <div class="code-box" style="font-size: 12px; padding: 12px;">
                    <span class="comment">// Arrow Function</span><br>
                    <span class="keyword">const</span> <span class="variable">greet</span> = () => {<br>
                    &nbsp;&nbsp;<span class="variable">console</span>.<span class="function">log</span>(<span class="string">"anneongghaseyo!"</span>);<br>
                    };<br><br>
                    
                    <span class="comment">// Calling the function</span><br>
                    <span class="variable">greet</span>(); <span class="comment">// Output: anneongghaseyo!</span><br><br>
                    
                    <span class="comment">// Arrow function with implicit return (one-liner)</span><br>
                    <span class="keyword">const</span> <span class="variable">multiply</span> = (<span class="variable">a</span>, <span class="variable">b</span>) => <span class="variable">a</span> * <span class="variable">b</span>;<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="function">multiply</span>(<span class="number">5</span>, <span class="number">3</span>)); <span class="comment">// Output: 15</span>
                </div>
            </div>
            
            <!-- 4. Function with Parameters -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">4. Function with Parameters</h5>
                <p style="color: #666; margin: 5px 0;">
                    <strong>Definition:</strong> Functions that accept inputs called <strong>parameters</strong>. 
                    Parameters make functions more flexible and reusable.
                </p>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like a <strong>coffee machine</strong> where you choose your 
                    coffee type, size, and sugar level. The machine uses your choices (parameters) to make your custom drink.</span>
                </div>
                <div class="code-box" style="font-size: 12px; padding: 12px;">
                    <span class="comment">// Function with Parameters</span><br>
                    <span class="keyword">function</span> <span class="function">greetUser</span>(<span class="variable">name</span>, <span class="variable">course</span>) {<br>
                    &nbsp;&nbsp;<span class="variable">console</span>.<span class="function">log</span>(<span class="string">"Hello "</span> + <span class="variable">name</span> + <span class="string">"! You are taking "</span> + <span class="variable">course</span> + <span class="string">"."</span>);<br>
                    }<br><br>
                    
                    <span class="comment">// Calling with arguments</span><br>
                    <span class="function">greetUser</span>(<span class="string">"Claudin"</span>, <span class="string">"BSIT"</span>);<br>
                    <span class="comment">// Output: Hello Claudin! You are taking BSIT.</span><br><br>
                    
                    <span class="comment">// Multiple parameters</span><br>
                    <span class="keyword">function</span> <span class="function">calculateSum</span>(<span class="variable">num1</span>, <span class="variable">num2</span>, <span class="variable">num3</span>) {<br>
                    &nbsp;&nbsp;<span class="keyword">return</span> <span class="variable">num1</span> + <span class="variable">num2</span> + <span class="variable">num3</span>;<br>
                    }<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="function">calculateSum</span>(<span class="number">10</span>, <span class="number">20</span>, <span class="number">30</span>)); <span class="comment">// Output: 60</span>
                </div>
            </div>
            
            <!-- 5. Function with Return -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">5. Function with Return Value</h5>
                <p style="color: #666; margin: 5px 0;">
                    <strong>Definition:</strong> Functions that <strong>return</strong> a value using the <code>return</code> 
                    keyword. The returned value can be stored or used elsewhere.
                </p>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like a <strong>vending machine</strong> that returns your change. 
                    You put in money, make a selection, and the machine gives you your product (return value).</span>
                </div>
                <div class="code-box" style="font-size: 12px; padding: 12px;">
                    <span class="comment">// Function with Return Value</span><br>
                    <span class="keyword">function</span> <span class="function">addNumbers</span>(<span class="variable">a</span>, <span class="variable">b</span>) {<br>
                    &nbsp;&nbsp;<span class="keyword">return</span> <span class="variable">a</span> + <span class="variable">b</span>;<br>
                    }<br><br>
                    
                    <span class="comment">// Storing returned value</span><br>
                    <span class="keyword">let</span> <span class="variable">result</span> = <span class="function">addNumbers</span>(<span class="number">15</span>, <span class="number">25</span>);<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">result</span>); <span class="comment">// Output: 40</span><br><br>
                    
                    <span class="comment">// Another example - returning a string</span><br>
                    <span class="keyword">function</span> <span class="function">getGreeting</span>(<span class="variable">name</span>) {<br>
                    &nbsp;&nbsp;<span class="keyword">return</span> <span class="string">"Good morning, "</span> + <span class="variable">name</span> + <span class="string">"!"</span>;<br>
                    }<br>
                    <span class="keyword">let</span> <span class="variable">greeting</span> = <span class="function">getGreeting</span>(<span class="string">"Claudin"</span>);<br>
                    <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">greeting</span>); <span class="comment">// Output: Good morning, Claudin!</span>
                </div>
            </div>
            
            <!-- 6. Anonymous Function -->
            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid #0f3460;">
                <h5 style="color: #0f3460; font-size: 17px;">6. Anonymous Function</h5>
                <p style="color: #666; margin: 5px 0;">
                    <strong>Definition:</strong> A function without a name. Often used as callbacks or 
                    immediately invoked function expressions (IIFE).
                </p>
                <div style="background: #e8f0fe; padding: 12px 16px; border-radius: 8px; margin: 8px 0;">
                    <strong>🌍 Real World:</strong> 
                    <span style="color: #444;">Like a <strong>one-time task</strong> or a <strong>temporary worker</strong> 
                    who does a specific job without needing a permanent name tag.</span>
                </div>
                <div class="code-box" style="font-size: 12px; padding: 12px;">
                    <span class="comment">// Anonymous Function stored in a variable</span><br>
                    <span class="keyword">const</span> <span class="variable">greet</span> = <span class="keyword">function</span>() {<br>
                    &nbsp;&nbsp;<span class="variable">console</span>.<span class="function">log</span>(<span class="string">"This is an anonymous function!"</span>);<br>
                    };<br>
                    <span class="variable">greet</span>(); <span class="comment">// Output: This is an anonymous function!</span><br><br>
                    
                    <span class="comment">// Anonymous function as a callback (passed as argument)</span><br>
                    <span class="keyword">setTimeout</span>(<span class="keyword">function</span>() {<br>
                    &nbsp;&nbsp;<span class="variable">console</span>.<span class="function">log</span>(<span class="string">"This runs after 2 seconds!"</span>);<br>
                    }, <span class="number">2000</span>);<br><br>
                    
                    <span class="comment">// IIFE - Immediately Invoked Function Expression</span><br>
                    (<span class="keyword">function</span>() {<br>
                    &nbsp;&nbsp;<span class="variable">console</span>.<span class="function">log</span>(<span class="string">"This runs immediately!"</span>);<br>
                    })(); <span class="comment">// Output: This runs immediately!</span>
                </div>
            </div>
        </div>
        

    `;
}


function renderFactoryLesson() {
    const container = document.getElementById('factoryLesson');
    if (!container) return;

    container.innerHTML = `
        <!-- INTRODUCTION -->
        <div class="lesson-section">
            <h3>🏭 JavaScript Factory Pattern</h3>
            <p class="subtitle">Create objects using a reusable factory function</p>

            <div style="background: #f8f9fa; padding: 15px 20px; border-radius: 12px; margin: 10px 0;">
                <h4 style="color: #0f3460;">📖 Definition</h4>
                <p style="color: #444; font-size: 15px; line-height: 1.6;">
                    The <strong>Factory Pattern</strong> is a creational design pattern
                    that uses a function to create and return objects. Instead of
                    creating objects individually, a factory function handles the
                    object creation process based on the information provided.
                </p>
            </div>

            <div class="real-world-box">
                <strong>🌍 Real World Analogy:</strong>
                <p>
                    Think of a <strong>manufacturing factory</strong> that produces
                    different products. Depending on the customer's order, the factory
                    can create a chair, table, or cabinet. Similarly, a JavaScript
                    factory function creates different objects depending on the
                    provided information.
                </p>
            </div>
        </div>

        <!-- HOW IT WORKS -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">⚙️ How the Factory Pattern Works</h4>

            <p style="color: #666; margin-bottom: 10px;">
                The Factory Pattern simplifies object creation by following these steps:
            </p>

            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px;">
                <ol style="color: #444; line-height: 2; padding-left: 22px;">
                    <li>Create a factory function.</li>
                    <li>Provide parameters to determine the object type.</li>
                    <li>The function creates an object based on the given information.</li>
                    <li>Return the newly created object.</li>
                    <li>Use the returned object in the program.</li>
                </ol>
            </div>
        </div>

        <!-- SAMPLE CODE -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">💻 Sample Code</h4>

            <p style="color: #666; margin-bottom: 10px;">
                This example demonstrates how a factory function creates different
                user objects based on their roles.
            </p>

            <div class="code-box">
                <span class="comment">// Factory Function</span><br>
                <span class="keyword">function</span> <span class="function">createUser</span>(<span class="variable">role</span>, <span class="variable">name</span>) {<br>
                &nbsp;&nbsp;<span class="keyword">if</span> (<span class="variable">role</span> === <span class="string">"Student"</span>) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">return</span> {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="variable">name</span>: <span class="variable">name</span>,<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="variable">role</span>: <span class="string">"Student"</span>,<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="variable">access</span>: <span class="string">"View Lessons"</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;};<br>
                &nbsp;&nbsp;} <span class="keyword">else if</span> (<span class="variable">role</span> === <span class="string">"Administrator"</span>) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">return</span> {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="variable">name</span>: <span class="variable">name</span>,<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="variable">role</span>: <span class="string">"Administrator"</span>,<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="variable">access</span>: <span class="string">"Manage Users"</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;};<br>
                &nbsp;&nbsp;}<br>
                }<br><br>

                <span class="comment">// Creating objects using the factory function</span><br>
                <span class="keyword">const</span> <span class="variable">student</span> = <span class="function">createUser</span>(<span class="string">"Student"</span>, <span class="string">"Claudin"</span>);<br>
                <span class="keyword">const</span> <span class="variable">admin</span> = <span class="function">createUser</span>(<span class="string">"Administrator"</span>, <span class="string">"Maria"</span>);<br><br>

                <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">student</span>);<br>
                <span class="comment">// Output: { name: "Claudin", role: "Student", access: "View Lessons" }</span><br><br>

                <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">admin</span>);<br>
                <span class="comment">// Output: { name: "Maria", role: "Administrator", access: "Manage Users" }</span>
            </div>
        </div>

        <!-- EXPLANATION -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">🔍 Understanding the Code</h4>

            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; margin-bottom: 10px;">
                <strong>1. createUser(role, name)</strong>
                <p style="color: #666;">The factory function that accepts the user's role and name.</p>
            </div>

            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; margin-bottom: 10px;">
                <strong>2. if and else if</strong>
                <p style="color: #666;">Checks the provided role to determine which object should be created.</p>
            </div>

            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; margin-bottom: 10px;">
                <strong>3. return</strong>
                <p style="color: #666;">Sends the newly created object back to the part of the program that called the function.</p>
            </div>

            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px;">
                <strong>4. createUser("Student", "Claudin")</strong>
                <p style="color: #666;">Calls the factory function to create a Student object.</p>
            </div>
        </div>

        <!-- ADVANTAGES -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">⭐ Advantages of the Factory Pattern</h4>
            <ul style="color: #444; line-height: 2; padding-left: 22px;">
                <li>Simplifies object creation.</li>
                <li>Reduces repeated code.</li>
                <li>Allows the creation of different object types.</li>
                <li>Makes code easier to organize and maintain.</li>
                <li>Promotes code reusability.</li>
            </ul>
        </div>
    `;
}


function renderSingletonLesson() {
    const container = document.getElementById('singletonLesson');
    if (!container) return;

    container.innerHTML = `
        <!-- INTRODUCTION -->
        <div class="lesson-section">
            <h3>🔐 JavaScript Singleton Pattern</h3>
            <p class="subtitle">Ensure that only one instance of an object exists</p>

            <div style="background: #f8f9fa; padding: 15px 20px; border-radius: 12px; margin: 10px 0;">
                <h4 style="color: #0f3460;">📖 Definition</h4>
                <p style="color: #444; font-size: 15px; line-height: 1.6;">
                    The <strong>Singleton Pattern</strong> is a creational design pattern
                    that ensures only one instance of an object is created and provides
                    a shared access point to that instance. Whenever the object is
                    requested again, the existing instance is returned instead of
                    creating a new one.
                </p>
            </div>

            <div class="real-world-box">
                <strong>🌍 Real World Analogy:</strong>
                <p>
                    Think of a <strong>school principal's office</strong>. A school
                    has only one principal's office where important decisions are
                    managed. Students and teachers access the same office instead
                    of creating multiple offices for the same purpose. The Singleton
                    Pattern follows the same idea by providing one shared object.
                </p>
            </div>
        </div>

        <!-- HOW IT WORKS -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">⚙️ How the Singleton Pattern Works</h4>

            <p style="color: #666; margin-bottom: 10px;">
                The Singleton Pattern follows these basic steps:
            </p>

            <div style="background: #f8f9fa; padding: 18px; border-radius: 12px;">
                <ol style="color: #444; line-height: 2; padding-left: 22px;">
                    <li>Create a variable that stores the instance.</li>
                    <li>Check whether an instance already exists.</li>
                    <li>If no instance exists, create a new object.</li>
                    <li>If an instance already exists, return the existing object.</li>
                    <li>Allow different parts of the program to access the same instance.</li>
                </ol>
            </div>
        </div>

        <!-- SAMPLE CODE -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">💻 Sample Code</h4>

            <p style="color: #666; margin-bottom: 10px;">
                This example demonstrates a Singleton Pattern used to manage
                application settings. Only one settings object is created,
                even when getInstance() is called multiple times.
            </p>

            <div class="code-box">
                <span class="comment">// Singleton Pattern using an IIFE</span><br>
                <span class="keyword">const</span> <span class="variable">AppSettings</span> = (<span class="keyword">function</span>() {<br>
                &nbsp;&nbsp;<span class="keyword">let</span> <span class="variable">instance</span>;<br><br>

                &nbsp;&nbsp;<span class="keyword">function</span> <span class="function">createInstance</span>() {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">return</span> {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="variable">appName</span>: <span class="string">"JavaScript Dashboard"</span>,<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="variable">theme</span>: <span class="string">"Light"</span>,<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="variable">language</span>: <span class="string">"English"</span><br>
                &nbsp;&nbsp;&nbsp;&nbsp;};<br>
                &nbsp;&nbsp;}<br><br>

                &nbsp;&nbsp;<span class="keyword">return</span> {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;<span class="function">getInstance</span>: <span class="keyword">function</span>() {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">if</span> (!<span class="variable">instance</span>) {<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="variable">instance</span> = <span class="function">createInstance</span>();<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br><br>

                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="keyword">return</span> <span class="variable">instance</span>;<br>
                &nbsp;&nbsp;&nbsp;&nbsp;}<br>
                &nbsp;&nbsp;};<br>
                })();<br><br>

                <span class="comment">// Getting the Singleton instance</span><br>
                <span class="keyword">const</span> <span class="variable">settingsA</span> = <span class="variable">AppSettings</span>.<span class="function">getInstance</span>();<br>
                <span class="keyword">const</span> <span class="variable">settingsB</span> = <span class="variable">AppSettings</span>.<span class="function">getInstance</span>();<br><br>

                <span class="comment">// Comparing both instances</span><br>
                <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">settingsA</span> === <span class="variable">settingsB</span>);<br>
                <span class="comment">// Output: true</span><br><br>

                <span class="comment">// Accessing the shared settings</span><br>
                <span class="variable">console</span>.<span class="function">log</span>(<span class="variable">settingsA</span>.<span class="variable">appName</span>);<br>
                <span class="comment">// Output: JavaScript Dashboard</span>
            </div>
        </div>

        <!-- EXPLANATION -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">🔍 Understanding the Code</h4>

            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; margin-bottom: 10px;">
                <strong>1. instance</strong>
                <p style="color: #666;">A variable that stores the single object created by the Singleton Pattern.</p>
            </div>

            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; margin-bottom: 10px;">
                <strong>2. createInstance()</strong>
                <p style="color: #666;">Creates and returns the application settings object.</p>
            </div>

            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; margin-bottom: 10px;">
                <strong>3. getInstance()</strong>
                <p style="color: #666;">Checks whether an instance exists. It creates one only if none exists; otherwise, it returns the existing instance.</p>
            </div>

            <div style="background: #f8f9fa; padding: 15px; border-radius: 12px;">
                <strong>4. settingsA === settingsB</strong>
                <p style="color: #666;">Checks whether both variables refer to the exact same object. The result is true.</p>
            </div>
        </div>

        <!-- ADVANTAGES -->
        <div class="lesson-section">
            <h4 style="color: #0f3460; margin-bottom: 10px;">⭐ Advantages of the Singleton Pattern</h4>
            <ul style="color: #444; line-height: 2; padding-left: 22px;">
                <li>Ensures only one instance is created.</li>
                <li>Provides a shared access point to an object.</li>
                <li>Prevents unnecessary duplicate objects.</li>
                <li>Useful for application settings and shared configurations.</li>
                <li>Helps manage shared resources.</li>
            </ul>
        </div>
    `;
}


console.log('js basics lessons loaded!');