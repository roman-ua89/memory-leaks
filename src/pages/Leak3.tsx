import {useEffect} from "react";
import code1 from '../assets/leak3/code1.png';
import code2 from '../assets/leak3/code2.png';
import result1 from '../assets/leak3/result1.png';
import result2 from '../assets/leak3/result2.png';

export const Leak3 = () => {
    const rootArr = new Array(1000000).fill('Roman Roman Roman Roman Roman ')

    const generateLongArray = () => {
        const arr = new Array(10000000).fill('Roman Roman Roman Roman ');
        rootArr.concat(arr);
    }

    useEffect(() => {
        let timerId = null;

        timerId = setTimeout(() => {
            generateLongArray();
        }, 100)

        // Missing: clearTimeout(timeoutId)
        return () => {
            clearTimeout(timerId);
        }
    }, [])

    return (
    <>
        <h1>Callbacks (timers)</h1>
        <p>When you set up a setInterval or setTimeout within a React component, the callback function you provide to these timers will be executed at the specified interval or after the specified delay. If you don't clear these timers when the component unmounts, the callback function (and potentially the component itself) can be kept alive in memory, leading to a memory leak.</p>
        <ol>
            <li><b>Closure over Component:</b> The callback function you pass to setInterval or setTimeout often closes over the component's state, props, or this context. This means the callback function retains a reference to the component instance.</li>
            <li><b>Unmounted Component Retention:</b> If the component unmounts while the timer is still running, the callback function (and thus the component instance) will be kept alive in memory. This prevents the garbage collector from reclaiming the memory used by the component.</li>
            <li><b>Repeated Mounting/Unmounting:</b> If the component is repeatedly mounted and unmounted (e.g., in a route change, a conditional rendering scenario, or inside a list), each mount will start new timers. The old timers will still be active and pointing to component instances that are no longer in the DOM. This quickly compounds the memory leak.</li>
        </ol>
        <h4>Code (with memory leak):</h4>
        <img src={code1} alt="code1" className="max-w-[800px]" />
        <p>Memory heap after switching between pages 10 times:</p>
        <img src={result1} alt="result1" className="max-w-[800px]" />

        <h4>Code (without memory leak):</h4>
        <img src={code2} alt="code2" className="max-w-[800px]" />
        <p>Memory heap after switching between pages 10 times:</p>
        <img src={result2} alt="result2" className="max-w-[800px]" />

    </>
    )
}