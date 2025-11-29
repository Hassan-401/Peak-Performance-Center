import React, { useState } from "react";
import "./Testimonials.css";
import { testimonialsData } from "../../data/testimonialsData";
import rightArrow from "../../assets/rightArrow.png";
import leftArrow from "../../assets/leftArrow.png";
import { motion } from "framer-motion";
const Testimonials = () => {
	const transition = { type: "spring", duration: 3 };
	const [selected, setSelected] = useState(0);
	const tLenght = testimonialsData.length;
	return (
		<div className="testimonials">
			<div className="left-t">
				<span>Testimonials</span>
				<span className="stroke-text">what they</span>
				<span>say about us</span>
				<motion.span
					key={selected}
					initial={{ opacity: 0, x: -100 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0, x: 100 }}
					transition={transition}
				>
					{testimonialsData[selected].review}
				</motion.span>
				<span>
					<span style={{ color: "var(--orange)" }}>
						{testimonialsData[selected].name}
					</span>{" "}
					- {testimonialsData[selected].status}
				</span>
			</div>
			<div className="right-t">
				<motion.div
					transition={{ ...transition, duration: 2 }}
					initial={{ opacity: 0, x: -100 }}
					whileInView={{ opacity: 1, x: 0 }}
				></motion.div>
				<motion.div
					transition={{ ...transition, duration: 2 }}
					initial={{ opacity: 0, x: 100 }}
					whileInView={{ opacity: 1, x: 0 }}
				></motion.div>
				<motion.img
					src={testimonialsData[selected].image}
					key={selected}
					initial={{ opacity: 0, x: 100 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0, x: -100 }}
					transition={transition}
				/>
				<div className="arrows">
					<img
						src={leftArrow}
						onClick={() => {
							selected === 0
								? setSelected(tLenght - 1)
								: setSelected(selected - 1);
						}}
					/>
					<img
						src={rightArrow}
						onClick={() => {
							selected === tLenght - 1
								? setSelected(0)
								: setSelected(selected + 1);
						}}
					/>
				</div>
			</div>
		</div>
	);
};

export default Testimonials;
