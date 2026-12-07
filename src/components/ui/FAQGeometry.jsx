
export default function FAQGeometry() {
    return (
        <div
            className="faq-developer-visual"
            aria-hidden="true"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 102 127"
                className="faq-developer-svg"
                focusable="false"
            >

                {/* Browser header */}

                <rect
                    x="0"
                    y="0"
                    width="102"
                    height="21"
                    rx="5"
                    fill="#A8AD96"
                />

                {/* Browser controls */}

                <circle
                    cx="9"
                    cy="10"
                    r="2"
                    fill="#101010"
                />

                <circle
                    cx="17"
                    cy="10"
                    r="2"
                    fill="#101010"
                />

                <circle
                    cx="25"
                    cy="10"
                    r="2"
                    fill="#101010"
                />

                {/* Sidebar */}

                <rect
                    x="0"
                    y="27"
                    width="33"
                    height="100"
                    rx="4"
                    fill="#B2AACF"
                />

                {/* Main content */}

                <rect
                    x="39"
                    y="27"
                    width="63"
                    height="43"
                    rx="4"
                    fill="#A5B6CE"
                />

                {/* Lower content block */}

                <rect
                    x="39"
                    y="76"
                    width="29"
                    height="51"
                    rx="4"
                    fill="#C6AE96"
                />

                {/* Outlined content block */}

                <rect
                    x="74"
                    y="76"
                    width="28"
                    height="51"
                    rx="4"
                    fill="none"
                    stroke="#A8AD96"
                    strokeWidth="1"
                />

            </svg>
        </div>
    )
}
