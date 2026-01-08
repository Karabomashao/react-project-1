const page = (
    <div>
        <img src='./public/react_logo.png' width='40px'/>
        <h1>Fun fact about React</h1>
        <ul>
            <li>Was first released in 2013</li>
            <li>Was originally created by Jordan Walke</li>
            <li>Has well over 100k starts on Github</li>
            <li>Is maintained by Facebook</li>
            <li>Powes thousands of enterprise apps, including mobile apps</li>
        </ul>
    </div>
)

ReactDOM.render(page, document.getElementById('root'))