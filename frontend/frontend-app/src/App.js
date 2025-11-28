import { useEffect, useState } from "react";

function App(){
	const [time, setTime] = useState(null);

	useEffect(() => {
		fetch("/db")
			.then(res => res.json())
			.then(data => setTime(data.db_time.now));
	}, []);

	return (
		<div style={{ padding: 20 }}>
			<h1>Frontend Connected to Backend</h1>
			<p>DB Time from Backend:</p>
			<pre>{time}</pre>
		</div>
	);
}

export default App;
