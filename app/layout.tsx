import {
	Links,
	Outlet,
} from 'react-router';


export default function Layout()
{
	return (
		<html>
			<head>
				<meta charSet='utf-8'/>
				<meta name='viewport' content='width=device-width, initial-scale=1'/>

				<Links/>
			</head>
			<body>
				<Outlet/>
			</body>
		</html>
	);
}
