import img1 from '../assets/img1.webp';
import img2 from '../assets/img2.webp';
import img3 from '../assets/img3.webp';

export const Home = () => {

    return (
        <>
            <h1>Theory</h1>
            <small>Resources:
                <a href='https://javascript.plainenglish.io/how-memory-management-works-in-javascript-with-simple-analogies-5ae49075a1f5'>1</a>
                <a href='https://javascript.info/garbage-collection'>2</a>
            </small>
            <h4>Reachability</h4>
            <p>The main concept of memory management in JavaScript is reachability.
               Simply put, “reachable” values are those that are accessible or usable somehow. They are guaranteed to be stored in memory.</p>
            <h4>Memory life cycle</h4>
            <p>JavaScript automatically allocates memory when objects are created and frees it when they are not used anymore (garbage collection).</p>
            <ul>
                <li>Allocate the memory you need</li>
                <li>Use the allocated memory (read, write)</li>
                <li>Release the allocated memory when it is not needed anymore</li>
            </ul>
            <p>JavaScript stores data in two main places: the stack and the heap.</p>
            <p><b>The heap is</b> a region of memory that's used for dynamic memory allocation. It's where objects and data structures are stored during the execution of JavaScript code.</p>
            <img src={img1} alt="stack and heap" />
            <h4>Stack Memory (Simple, Fixed-Size Values)</h4>
            <p><b>Primitive values</b> — like numbers, strings, and booleans — go on the stack.</p>
            <p>Think of it like a stack of trays in a cafeteria.
                You can only add or remove from the top. It’s organized, fast, and perfect for items that are small and have a known size.
            </p>
            <h4>Heap Memory (Dynamic, Complex Values)</h4>
            <p><b>Objects</b>, <b>arrays</b>, and <b>functions</b> are stored on the heap, a larger, more flexible memory area.</p>
            <p>Think of the heap like a big warehouse where items can vary in size and shape.
                When you create an object, JavaScript stores the actual object in the warehouse (heap) and places a note (a reference) to its location on the stack.
            </p>
            <img src={img2} alt="" />
           <h4>Garbage Collection: The Cleanup Crew</h4>
            <p>When memory is no longer needed, the garbage collector (GC) reclaims it automatically.</p>
           <p>Imagine your program as a giant tree. The trunk is your global scope, and every branch or leaf connected to it represents an active variable, object, or reference.</p>
            <p>Over time, some branches break off — for example, when you set an object to null or when a function finishes executing and its variables go out of scope. Those disconnected branches (unreachable objects) are no longer part of the living tree.</p>
            <p>The garbage collector acts like nature itself: it periodically checks for fallen leaves (unreachable objects), clears them away, and recycles the nutrients (memory) so new leaves can grow.</p>

            <h4>The Mark-and-Sweep Algorithm</h4>
            <p>The most widely used algorithm is called <b>mark-and-sweep</b>.</p>
            <ol>
                <li><b>Mark phase:</b> The GC starts from “root” references — global variables and active function scopes — and marks everything reachable from them as “in use.”</li>
                <li><b>Sweep phase:</b> It then sweeps through memory and removes anything that wasn’t marked, freeing the space.</li>
            </ol>
            <img src={img3} alt="" />
            <ol>
                <li>
                    <p><b>Initial State (Left Panel of the Image):</b></p>
                    <ul>
                        <li><b>Objects (Blue Circles):</b> These are the boxes (data/variables) currently in your memory. Some are connected to others (represented by arrows), meaning one box might contain a reference to another.</li>
                        <li><b>Reachable Objects</b> (Lighter Blue Boxes): These represent parts of the memory that could be occupied, but aren’t necessarily in use by a live object right now.</li>
                        <li><b>Roots (Implicit):</b> Imagine you have a few special “starting points” in your program (like global variables or variables in currently running functions). These are your “roots.” Anything you can reach from these roots is considered important.</li>
                    </ul>
                </li>
                <li>
                    <p><b>Marking Phase (Middle Panel of the Image):</b></p>
                    <ul>
                        <li><b>The “Tagging” Process:</b> The Garbage Collector (GC) acts like a detective. It starts from those “roots” and goes around the memory room.</li>
                        <li><b>“If you can find it, it’s alive!”</b> Anything it can reach by following the connections (the arrows) from the roots, it “marks” or “tags” as currently in use (represented by the green circles and green arrows). This is like saying, “This box and everything connected to it is important; don’t throw it out!”</li>
                        <li><b>Unmarked Objects (Gray Circles):</b> Any boxes that the detective couldn’t reach from the roots are left unmarked. These are the “junk” boxes that no one seems to need anymore.</li>
                    </ul>
                </li>
                <li>
                    <p><b>Sweeping Phase (Right Panel of the Image):</b></p>
                    <ul>
                        <li><b>The “Cleanup” Process:</b> Once the marking is done, the GC goes through the entire memory room again.</li>
                        <li><b>“Out with the old!”</b> Any boxes that were not marked (the gray circles from the previous phase) are considered junk. The GC removes them, freeing up those spots in the memory room.</li>
                        <li><b>“Reclaimed Free Memory” (Dashed Boxes):</b> These are the spaces where the junk boxes used to be. Now they’re empty and ready for new items.</li>
                    </ul>
                </li>
            </ol>

            <h4>Some of the optimizations:</h4>
            <ul>
                <li><b>Generational collection</b> – objects are split into two sets: “new ones” and “old ones”. In typical code, many objects have a short life span: they appear, do their job and die fast, so it makes sense to track new objects and clear the memory from them if that’s the case. Those that survive for long enough, become “old” and are examined less often.</li>
                <li><b>Incremental collection</b> - if there are many objects, and we try to walk and mark the whole object set at once, it may take some time and introduce visible delays in the execution. So the engine splits the whole set of existing objects into multiple parts. And then clear these parts one after another. There are many small garbage collections instead of a total one. That requires some extra bookkeeping between them to track changes, but we get many tiny delays instead of a big one.</li>
                <li><b>Idle-time collection</b> – the garbage collector tries to run only while the CPU is idle, to reduce the possible effect on the execution.</li>
            </ul>
            <h4>Summary</h4>
            <ul>
                <li>Garbage collection is performed automatically. We cannot force or prevent it.</li>
                <li>Objects are retained in memory while they are reachable.</li>
                <li>Being referenced is not the same as being reachable (from a root): a pack of interlinked objects can become unreachable as a whole, as we’ve seen in the example above.</li>
            </ul>
        </>
    )
}