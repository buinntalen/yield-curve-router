import { Button, Card, Icon } from "@stellar/design-system"
import React from "react"
import { Link } from "react-router-dom"
import { GuessTheNumber } from "../components/GuessTheNumber"
import { labPrefix } from "../contracts/util"
import styles from "./Home.module.css"

const Home: React.FC = () => (
	<div className={styles.Home}>
		<div>
			<h1>Route stablecoins to the best yield, automatically.</h1>

			<p>
				YieldCurve Router is a scaffolded Soroban workspace for building an
				automated yield-routing contract that shifts user stablecoins to the
				highest-APY lending pool in a single transaction. This frontend stays
				lightweight so you can test wallet connections, contract calls, and
				transaction flow while the routing logic evolves.{" "}
				<Link
					to="https://scaffoldstellar.org/docs/intro"
					className="Link Link--primary"
					target="_blank"
				>
					View docs
				</Link>
			</p>
		</div>

		<Card>
			<h2>
				<Icon.File06 size="lg" />
				Scaffold Demo
			</h2>

			<p>
				<strong>Guess The Number:</strong> a placeholder contract remains in the
				scaffold so the wallet flow, client generation, and debug tooling stay
				exercisable while YieldCurve Router is being built. Use the{" "}
				<Link
					to="https://scaffoldstellar.org/docs/tutorial/overview"
					className="Link Link--primary"
					target="_blank"
				>
					Scaffold tutorial
				</Link>{" "}
				as a reference if you want to swap in your own contract client.
			</p>

			<GuessTheNumber />

			<p>Explore the existing scaffold references while the router contract is in progress:</p>

			<nav>
				<Link to="https://github.com/OpenZeppelin/stellar-contracts/tree/main/examples">
					<Button variant="tertiary" size="md">
						OpenZeppelin sample contracts
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
				<Link to="https://github.com/stellar/soroban-examples">
					<Button variant="tertiary" size="md">
						Soroban sample contracts
						<Icon.ArrowUpRight size="md" />
					</Button>
				</Link>
			</nav>
		</Card>

		<Card>
			<h2>
				<Icon.Code02 size="lg" />
				Build the Router
			</h2>

			<ol>
				<li>Add routing and pool adapter contracts under <code>/contracts</code></li>
				<li>Generate or update TypeScript clients for the frontend in <code>/src/contracts</code></li>
				<li>Run <code>npm run dev</code> for the local UI and contract watch loop</li>
				<li>Use the Contract Explorer and transaction tools to verify route behavior</li>
			</ol>

			<p>
				Keep the work safe by testing quote freshness, slippage limits, and
				edge-case reverts before promoting a route.{" "}
				<Link
					to="https://developers.stellar.org/docs/build/smart-contracts/getting-started/setup"
					className="Link Link--primary"
				>
					Review Soroban setup docs
				</Link>
				<br />
				Use the issue backlog to stage work by wave: contract logic first, then
				security testing, then integration cleanup.{" "}
				<Link
					to="/debug"
					className="Link Link--primary"
				>
					Open the Contract Explorer
				</Link>
				<br />
				When you are ready to connect a wallet and inspect transactions,{" "}
				<Link
					to={labPrefix()}
					className="Link Link--primary"
				>
					open the Transaction Explorer
				</Link>
			</p>
		</Card>

		<section>
			<Card>
				<Icon.Code02 size="lg" />
				<p>
					Invoke your smart contract using the
					<Link to="/debug" className="Link Link--primary">
						Contract Explorer
					</Link>
				</p>
			</Card>

			<Card>
				<Icon.SearchLg size="lg" />
				<p>
					Browse your local transactions with the
					<Link to={labPrefix()} className="Link Link--primary">
						Transaction Explorer
					</Link>
				</p>
			</Card>
		</section>
	</div>
)

export default Home
