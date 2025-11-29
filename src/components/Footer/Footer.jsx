import React from "react";
import "./Footer.css";
import Github from "../../assets/github.png";
import instagram from "../../assets/instagram.png";
import Linkedin from "../../assets/linkedin.png";
import Logo from "../../assets/logo.png";
const Footer = () => {
	return (
		<div className="footer-container">
			<hr />
			<div className="footer">
				<div className="social-links">
					<img src={Github} />
					<img src={instagram} />
					<img src={Linkedin} />
				</div>
				<div className="logo-f">
					<img src={Logo} />
				</div>
			</div>
			<div className="blur footer-blur-1"></div>
			<div className="blur footer-blur-2"></div>
		</div>
	);
};

export default Footer;
