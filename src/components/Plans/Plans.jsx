import React from "react";
import { plansData } from "../../data/plansData";
import whtieTick from "../../assets/whiteTick.png";
import "./Plans.css";
const Plans = () => {
	return (
		<div className="plans-container" >
			<div className="blur plans-blur-1"></div>
			<div className="blur plans-blur-2"></div>
			<div className="programs-header">
				<span className="stroke-text">READY TO START</span>
				<span>YOUR JOURNEY</span>
				<span className="stroke-text">NOW WITH US</span>
			</div>

			{/*plans card */}
			<div className="plans" id="plans">
				{plansData.map((plan, i) => (
					<div className="plan">
						{plan.icon}
						<span>{plan.name}</span>
						<span>{plan.price}</span>
						<div className="features">
							{plan.features.map((feature) => (
								<div className="feature">
									<img src={whtieTick} />
									<span key={i}>{feature}</span>
								</div>
							))}
						</div>
						<div>
							<span>see more benefits -{">"}</span>
						</div>
						<button className="btn">Join Now</button>
					</div>
				))}
			</div>
		</div>
	);
};

export default Plans;
