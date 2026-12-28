export default function IconSprite() {
  return (
    <>
      <svg
        aria-hidden="true"
        focusable="false"
        height="0"
        style={{ position: "absolute" }}
        width="0"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter
            height="140%"
            id="dst-text-outline-thin"
            width="140%"
            x="-20%"
            y="-20%"
          >
            <feMorphology
              in="SourceGraphic"
              operator="dilate"
              radius="1"
              result="expanded"
            />
            <feComposite in="expanded" in2="SourceAlpha" operator="out" />
          </filter>
        </defs>
      </svg>
      <div
        className="svg-sprite"
        style={{
          position: "absolute",
          width: "0",
          height: "0",
          overflow: "clip",
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg">
          <symbol fill="none" id="arrow-navbar" viewBox="0 0 24 24">
            <polygon
              fill="currentColor"
              points="7.7 23.9 4.8 21.1 13.9 12 4.8 2.9 7.7 0.1 19.6 12 7.7 23.9"
            />
          </symbol>
          <view id="arrow-navbar-view" viewBox="0 0 24 24" />
          <symbol fill="none" id="arrow-tabs" viewBox="0 0 24 24">
            <path
              d="m15.5 19-6.293-6.293a1 1 0 0 1 0-1.414L15.5 5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </symbol>
          <view id="arrow-tabs-view" viewBox="0 24 24 24" />
          <symbol fill="none" id="arrow-toc-toggle" viewBox="0 0 24 24">
            <path
              d="m19 9-6.293 6.293a1 1 0 0 1-1.414 0L5 9"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </symbol>
          <view id="arrow-toc-toggle-view" viewBox="0 48 24 24" />
          <symbol fill="none" id="cta-icon-1" viewBox="0 0 19 12">
            <path
              d="M4.86719 0.0947266H4.87305V0.100586L9.42188 5.79688L4.87305 11.4932V11.5H4.86719L4.79199 11.5947V11.5H2.59277L2.51758 11.5947V11.5H0V11.4932L4.54883 5.79688L0 0.100586V0.0947266H2.51758V0L2.59277 0.0947266H4.79199V0L4.86719 0.0947266Z"
              fill="white"
              opacity="0.65"
            >
              <animate
                attributeName="opacity"
                dur="1.6s"
                repeatCount="indefinite"
                values="0.65;0.15;0.65"
              />
            </path>
            <path
              d="M14.2881 0.0947266H14.2939V0.100586L18.8428 5.79688L14.2939 11.4932V11.5H14.2881L14.2129 11.5947V11.5H12.0146L11.9395 11.5947V11.5H9.42188V11.4932L13.9707 5.79688L9.42188 0.100586V0.0947266H11.9395V0L12.0146 0.0947266H14.2129V0L14.2881 0.0947266Z"
              fill="white"
              opacity="0.15"
            >
              <animate
                attributeName="opacity"
                dur="1.6s"
                repeatCount="indefinite"
                values="0.15;0.65;0.15"
              />
            </path>
          </symbol>
          <view id="cta-icon-1-view" viewBox="0 72 19 12" />
          <symbol id="icon-mail" viewBox="0 0 32 32">
            <path
              d="M27 21.775v-9.9s-10.01 6.985-10.982 7.348C15.058 18.878 5 11.875 5 11.875v9.9c0 1.375.293 1.65 1.65 1.65h18.7c1.393 0 1.65-.242 1.65-1.65m-.017-11.841c0-1.002-.291-1.359-1.633-1.359H6.65c-1.38 0-1.65.429-1.65 1.43l.016.154s9.939 6.842 11 7.216C17.14 16.941 27 10.005 27 10.005z"
              fill="currentColor"
            />
          </symbol>
          <view id="icon-mail-view" viewBox="0 84 32 32" />
          <symbol id="icon-plus" viewBox="0 0 32 32">
            <g fill="currentColor">
              <path d="M14 7h4v18h-4z" />
              <path d="M7 14h18v4H7z" />
            </g>
          </symbol>
          <view id="icon-plus-view" viewBox="0 116 32 32" />
          <symbol fill="none" id="lib-icon-arrow-right-big" viewBox="0 0 39 79">
            <path
              d="M39 39.5L3.61498e-07 79L18.8741 39.5L3.8147e-06 -1.70474e-06L39 39.5Z"
              fill="currentColor"
            />
          </symbol>
          <view id="lib-icon-arrow-right-big-view" viewBox="0 148 39 79" />
          <symbol fill="none" id="lib-icon-arrow-right" viewBox="0 0 8 12">
            <path d="M1 1L6 6L1 11" stroke="currentColor" strokeWidth="2" />
          </symbol>
          <view id="lib-icon-arrow-right-view" viewBox="0 227 8 12" />
          <symbol fill="none" id="lib-icon-arrow1" viewBox="0 0 24 24">
            <path
              d="M4 12h16m0 0-6 6m6-6-6-6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </symbol>
          <view id="lib-icon-arrow1-view" viewBox="0 239 24 24" />
          <symbol fill="none" id="lib-icon-arrow2" viewBox="0 0 24 24">
            <path
              d="m9.5 5 6.293 6.293a1 1 0 0 1 0 1.414L9.5 19"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </symbol>
          <view id="lib-icon-arrow2-view" viewBox="0 263 24 24" />
          <symbol fill="none" id="lib-icon-arrow3" viewBox="0 0 24 24">
            <path
              d="M8 17.178V6.822a1 1 0 0 1 1.537-.844l8.137 5.178a1 1 0 0 1 0 1.688l-8.137 5.178A1 1 0 0 1 8 17.178"
              fill="currentColor"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </symbol>
          <view id="lib-icon-arrow3-view" viewBox="0 287 24 24" />
          <symbol fill="none" id="lib-icon-arrow4" viewBox="0 0 24 24">
            <path
              d="M6.343 17.657 17.657 6.343m0 0v8.486m0-8.486H9.172"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </symbol>
          <view id="lib-icon-arrow4-view" viewBox="0 311 24 24" />
          <symbol fill="none" id="lib-icon-arrow5" viewBox="0 0 10 16">
            <path
              d="M10 7.68828L-6.7213e-07 15.3766L3.06306 7.68828L0 -4.37114e-07L10 7.68828Z"
              fill="currentColor"
            />
          </symbol>
          <view id="lib-icon-arrow5-view" viewBox="0 335 10 16" />
          <symbol fill="none" id="lib-icon-arrow6" viewBox="0 0 14 6">
            <path
              d="M9.74 5.28C9.87333 4.93333 10.02 4.61333 10.18 4.32C10.34 4.01333 10.52 3.72667 10.72 3.46H0V1.82H10.72C10.5333 1.55333 10.36 1.27333 10.2 0.98C10.04 0.673334 9.89333 0.346667 9.76 0H11.28C12.1067 0.973334 13.0133 1.71333 14 2.22V3.08C13.0133 3.56 12.1067 4.29333 11.28 5.28H9.74Z"
              fill="currentColor"
            />
          </symbol>
          <view id="lib-icon-arrow6-view" viewBox="0 351 14 6" />
          <symbol fill="none" id="lib-icon-arrow7" viewBox="0 0 19 12">
            <path
              d="M4.86719 0.0947266H4.87305V0.100586L9.42188 5.79688L4.87305 11.4932V11.5H4.86719L4.79199 11.5947V11.5H2.59277L2.51758 11.5947V11.5H0V11.4932L4.54883 5.79688L0 0.100586V0.0947266H2.51758V0L2.59277 0.0947266H4.79199V0L4.86719 0.0947266Z"
              fill="white"
              opacity="0.65"
            >
              <animate
                attributeName="opacity"
                dur="1.6s"
                repeatCount="indefinite"
                values="0.65;0.15;0.65"
              />
            </path>
            <path
              d="M14.2881 0.0947266H14.2939V0.100586L18.8428 5.79688L14.2939 11.4932V11.5H14.2881L14.2129 11.5947V11.5H12.0146L11.9395 11.5947V11.5H9.42188V11.4932L13.9707 5.79688L9.42188 0.100586V0.0947266H11.9395V0L12.0146 0.0947266H14.2129V0L14.2881 0.0947266Z"
              fill="white"
              opacity="0.15"
            >
              <animate
                attributeName="opacity"
                dur="1.6s"
                repeatCount="indefinite"
                values="0.15;0.65;0.15"
              />
            </path>
          </symbol>
          <view id="lib-icon-arrow7-view" viewBox="0 357 19 12" />
          <symbol fill="none" id="lib-icon-calendar" viewBox="0 0 24 24">
            <path
              d="M20 10V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3m16 0v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9m16 0H4m4-7v4m8-4v4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <rect
              fill="currentColor"
              height="3"
              rx=".5"
              width="3"
              x="6"
              y="12"
            />
            <rect
              fill="currentColor"
              height="3"
              rx=".5"
              width="3"
              x="10.5"
              y="12"
            />
            <rect
              fill="currentColor"
              height="3"
              rx=".5"
              width="3"
              x="15"
              y="12"
            />
          </symbol>
          <view id="lib-icon-calendar-view" viewBox="0 369 24 24" />
          <symbol fill="none" id="lib-icon-cart" viewBox="0 0 24 24">
            <path
              d="M3 3h1.371A2 2 0 0 1 6.33 4.595l2.34 11.31a2 2 0 0 0 1.959 1.595H17.5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <path
              d="M6.824 7h12.85a1 1 0 0 1 .962 1.275l-1.014 3.55A3 3 0 0 1 16.737 14h-8.46"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <circle
              cx="16.5"
              cy="20.5"
              fill="currentColor"
              r=".5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <circle
              cx=".5"
              cy=".5"
              fill="currentColor"
              r=".5"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              transform="matrix(1 0 0 -1 10 21)"
            />
          </symbol>
          <view id="lib-icon-cart-view" viewBox="0 393 24 24" />
          <symbol fill="none" id="lib-icon-clock" viewBox="0 0 24 24">
            <path
              d="m17 7 1-1M10 3h4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <circle
              cx="12"
              cy="13"
              r="7"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <path
              d="M12 13v-3"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </symbol>
          <view id="lib-icon-clock-view" viewBox="0 417 24 24" />
          <symbol fill="none" id="lib-icon-external" viewBox="0 0 17 18">
            <path
              d="M16.086 0h-5.154a.917.917 0 0 0-.913.913c0 .5.412.912.913.912h2.935L6.472 9.43a.907.907 0 0 0 0 1.289.91.91 0 0 0 1.288 0l7.413-7.586v2.934c0 .501.412.913.913.913a.917.917 0 0 0 .912-.913V.913A.917.917 0 0 0 16.086 0"
              fill="currentColor"
            />
            <path
              d="M13.725 8.464a.916.916 0 0 0-.912.913v3.668c0 1.181-.967 2.13-2.13 2.13h-6.71a2.135 2.135 0 0 1-2.13-2.13v-6.71c0-1.181.966-2.13 2.13-2.13H7.64a.916.916 0 0 0 .913-.912.916.916 0 0 0-.913-.913H3.973A3.975 3.975 0 0 0 0 6.353v6.71a3.975 3.975 0 0 0 3.973 3.973h6.71a3.975 3.975 0 0 0 3.973-3.973V9.377a.944.944 0 0 0-.93-.913"
              fill="currentColor"
            />
          </symbol>
          <view id="lib-icon-external-view" viewBox="0 441 17 18" />
          <symbol fill="none" id="lib-icon-mail" viewBox="0 0 24 24">
            <path
              d="m4 7 6.2 4.65a3 3 0 0 0 3.6 0L20 7"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <rect
              height="14"
              rx="2"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              width="18"
              x="3"
              y="5"
            />
          </symbol>
          <view id="lib-icon-mail-view" viewBox="0 459 24 24" />
          <symbol fill="none" id="lib-icon-minus" viewBox="0 0 24 24">
            <path
              d="M7 12h10"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </symbol>
          <view id="lib-icon-minus-view" viewBox="0 483 24 24" />
          <symbol fill="none" id="lib-icon-pause" viewBox="0 0 60 60">
            <path
              d="M23.125 40H26.875V20H23.125V40ZM33.125 40H36.875V20H33.125V40ZM30 55C26.5833 55 23.3542 54.3438 20.3125 53.0312C17.2708 51.7188 14.6146 49.9271 12.3438 47.6562C10.0729 45.3854 8.28125 42.7292 6.96875 39.6875C5.65625 36.6458 5 33.4167 5 30C5 26.5417 5.65625 23.2917 6.96875 20.25C8.28125 17.2083 10.0729 14.5625 12.3438 12.3125C14.6146 10.0625 17.2708 8.28125 20.3125 6.96875C23.3542 5.65625 26.5833 5 30 5C33.4583 5 36.7083 5.65625 39.75 6.96875C42.7917 8.28125 45.4375 10.0625 47.6875 12.3125C49.9375 14.5625 51.7188 17.2083 53.0312 20.25C54.3438 23.2917 55 26.5417 55 30C55 33.4167 54.3438 36.6458 53.0312 39.6875C51.7188 42.7292 49.9375 45.3854 47.6875 47.6562C45.4375 49.9271 42.7917 51.7188 39.75 53.0312C36.7083 54.3438 33.4583 55 30 55ZM30 51.25C35.9167 51.25 40.9375 49.1771 45.0625 45.0312C49.1875 40.8854 51.25 35.875 51.25 30C51.25 24.0833 49.1875 19.0625 45.0625 14.9375C40.9375 10.8125 35.9167 8.75 30 8.75C24.125 8.75 19.1146 10.8125 14.9688 14.9375C10.8229 19.0625 8.75 24.0833 8.75 30C8.75 35.875 10.8229 40.8854 14.9688 45.0312C19.1146 49.1771 24.125 51.25 30 51.25Z"
              fill="white"
            />
          </symbol>
          <view id="lib-icon-pause-view" viewBox="0 507 60 60" />
          <symbol fill="none" id="lib-icon-phone" viewBox="0 0 24 24">
            <path
              d="M12.843 18.157c1.713.862 3.73 1.483 6.095 1.75.574.064 1.062-.396 1.062-.974v-2.152a1 1 0 0 0-.758-.97l-2.693-.674a1 1 0 0 0-.95.263zm0 0c-3.116-1.568-5.226-3.932-6.602-6.398m0 0c-1.31-2.35-1.955-4.792-2.166-6.728C4.013 4.469 4.469 4 5.034 4H7.18a1 1 0 0 1 .98.804l.735 3.671a1 1 0 0 1-.273.903z"
              stroke="#fff"
              strokeWidth="2"
            />
          </symbol>
          <view id="lib-icon-phone-view" viewBox="0 567 24 24" />
          <symbol fill="none" id="lib-icon-pin" viewBox="0 0 24 24">
            <circle
              cx="12"
              cy="10"
              r="3"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <path
              d="M19 9.75C19 15.375 12 21 12 21S5 15.375 5 9.75C5 6.022 8.134 3 12 3s7 3.022 7 6.75"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </symbol>
          <view id="lib-icon-pin-view" viewBox="0 591 24 24" />
          <symbol fill="none" id="lib-icon-play2" viewBox="0 0 60 60">
            <path
              d="M23.9375 40.625L40.625 30L23.9375 19.375V40.625ZM30 55C26.5833 55 23.3542 54.3438 20.3125 53.0312C17.2708 51.7188 14.6146 49.9271 12.3438 47.6562C10.0729 45.3854 8.28125 42.7292 6.96875 39.6875C5.65625 36.6458 5 33.4167 5 30C5 26.5417 5.65625 23.2917 6.96875 20.25C8.28125 17.2083 10.0729 14.5625 12.3438 12.3125C14.6146 10.0625 17.2708 8.28125 20.3125 6.96875C23.3542 5.65625 26.5833 5 30 5C33.4583 5 36.7083 5.65625 39.75 6.96875C42.7917 8.28125 45.4375 10.0625 47.6875 12.3125C49.9375 14.5625 51.7188 17.2083 53.0312 20.25C54.3438 23.2917 55 26.5417 55 30C55 33.4167 54.3438 36.6458 53.0312 39.6875C51.7188 42.7292 49.9375 45.3854 47.6875 47.6562C45.4375 49.9271 42.7917 51.7188 39.75 53.0312C36.7083 54.3438 33.4583 55 30 55ZM30 51.25C35.9167 51.25 40.9375 49.1771 45.0625 45.0312C49.1875 40.8854 51.25 35.875 51.25 30C51.25 24.0833 49.1875 19.0625 45.0625 14.9375C40.9375 10.8125 35.9167 8.75 30 8.75C24.125 8.75 19.1146 10.8125 14.9688 14.9375C10.8229 19.0625 8.75 24.0833 8.75 30C8.75 35.875 10.8229 40.8854 14.9688 45.0312C19.1146 49.1771 24.125 51.25 30 51.25Z"
              fill="white"
            />
          </symbol>
          <view id="lib-icon-play2-view" viewBox="0 615 60 60" />
          <symbol fill="none" id="lib-icon-plus" viewBox="0 0 24 24">
            <path
              d="M7 12L12 12M12 12L17 12M12 12V7M12 12L12 17"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </symbol>
          <view id="lib-icon-plus-view" viewBox="0 675 24 24" />
          <symbol fill="none" id="lib-icon-search" viewBox="0 0 50 50">
            <circle
              cx="20.5061"
              cy="20.5059"
              r="13.5"
              stroke="currentColor"
              strokeWidth="2"
              transform="rotate(-45 20.5061 20.5059)"
            />
            <line
              stroke="currentColor"
              strokeWidth="2"
              x1="30.4063"
              x2="39.5987"
              y1="29.6982"
              y2="38.8906"
            />
          </symbol>
          <view id="lib-icon-search-view" viewBox="0 699 50 50" />
          <symbol fill="none" id="lib-icon-share-link" viewBox="0 0 20 16">
            <path
              d="M7.90744 9.90744L11.9074 5.90744M6.40744 12.4074L4.40744 14.4074C2.50744 16.3074 -0.492562 13.3074 1.40744 11.4074L4.90744 7.90744M13.4074 3.40744L15.4074 1.40744C17.3074 -0.492562 20.3074 2.50744 18.4074 4.40744L14.9074 7.90744"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.6"
            />
          </symbol>
          <view id="lib-icon-share-link-view" viewBox="0 749 20 16" />
          <symbol fill="none" id="lib-icon-x" viewBox="0 0 24 24">
            <path
              d="m8 8 8 8M16 8l-8 8"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </symbol>
          <view id="lib-icon-x-view" viewBox="0 765 24 24" />
          <symbol fill="none" id="social-facebook" viewBox="0 0 24 24">
            <path
              d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z"
              fill="currentColor"
            />
          </symbol>
          <view id="social-facebook-view" viewBox="0 789 24 24" />
          <symbol fill="none" id="social-instagram" viewBox="0 0 24 24">
            <path
              d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2C22 17.7383 21.3889 19.2135 20.3012 20.3012C19.2135 21.3889 17.7383 22 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8C2 6.26174 2.61107 4.78649 3.69878 3.69878C4.78649 2.61107 6.26174 2 7.8 2ZM7.6 4C6.64522 4 5.72955 4.37928 5.05442 5.05442C4.37928 5.72955 4 6.64522 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4C17.3548 20 18.2705 19.6207 18.9456 18.9456C19.6207 18.2705 20 17.3548 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6ZM17.25 5.5C17.5815 5.5 17.8995 5.6317 18.1339 5.86612C18.3683 6.10054 18.5 6.41848 18.5 6.75C18.5 7.08152 18.3683 7.39946 18.1339 7.63388C17.8995 7.8683 17.5815 8 17.25 8C16.9185 8 16.6005 7.8683 16.3661 7.63388C16.1317 7.39946 16 7.08152 16 6.75C16 6.41848 16.1317 6.10054 16.3661 5.86612C16.6005 5.6317 16.9185 5.5 17.25 5.5ZM12 7C13.3261 7 14.5979 7.52678 15.5355 8.46447C16.4732 9.40215 17 10.6739 17 12C17 13.3261 16.4732 14.5979 15.5355 15.5355C14.5979 16.4732 13.3261 17 12 17C10.6739 17 9.40215 16.4732 8.46447 15.5355C7.52678 14.5979 7 13.3261 7 12C7 10.6739 7.52678 9.40215 8.46447 8.46447C9.40215 7.52678 10.6739 7 12 7ZM12 9C11.2044 9 10.4413 9.31607 9.87868 9.87868C9.31607 10.4413 9 11.2044 9 12C9 12.7956 9.31607 13.5587 9.87868 14.1213C10.4413 14.6839 11.2044 15 12 15C12.7956 15 13.5587 14.6839 14.1213 14.1213C14.6839 13.5587 15 12.7956 15 12C15 11.2044 14.6839 10.4413 14.1213 9.87868C13.5587 9.31607 12.7956 9 12 9Z"
              fill="currentColor"
            />
          </symbol>
          <view id="social-instagram-view" viewBox="0 813 24 24" />
          <symbol fill="none" id="social-linkedin" viewBox="0 0 24 24">
            <path
              d="M6.93994 4.99999C6.93968 5.53043 6.72871 6.03903 6.35345 6.41391C5.97819 6.7888 5.46937 6.99926 4.93894 6.99899C4.40851 6.99873 3.89991 6.78776 3.52502 6.4125C3.15014 6.03724 2.93968 5.52843 2.93994 4.99799C2.94021 4.46756 3.15117 3.95896 3.52644 3.58407C3.9017 3.20919 4.41051 2.99873 4.94094 2.99899C5.47137 2.99926 5.97998 3.21023 6.35486 3.58549C6.72975 3.96075 6.94021 4.46956 6.93994 4.99999ZM6.99994 8.47999H2.99994V21H6.99994V8.47999ZM13.3199 8.47999H9.33994V21H13.2799V14.43C13.2799 10.77 18.0499 10.43 18.0499 14.43V21H21.9999V13.07C21.9999 6.89999 14.9399 7.12999 13.2799 10.16L13.3199 8.47999Z"
              fill="currentColor"
            />
          </symbol>
          <view id="social-linkedin-view" viewBox="0 837 24 24" />
          <symbol fill="none" id="social-tiktok" viewBox="0 0 24 24">
            <path
              d="M17.2806 5.13333C16.4961 4.26614 16.0637 3.15267 16.0638 2H12.5166V15.7778C12.4898 16.5235 12.1648 17.2301 11.61 17.7483C11.0553 18.2666 10.3143 18.556 9.54337 18.5556C7.91326 18.5556 6.55867 17.2667 6.55867 15.6667C6.55867 13.7556 8.46429 12.3222 10.4273 12.9111V9.4C6.46684 8.88889 3 11.8667 3 15.6667C3 19.3667 6.16837 22 9.53189 22C13.1365 22 16.0638 19.1667 16.0638 15.6667V8.67778C17.5022 9.67761 19.2291 10.2141 21 10.2111V6.77778C21 6.77778 18.8418 6.87778 17.2806 5.13333Z"
              fill="currentColor"
            />
          </symbol>
          <view id="social-tiktok-view" viewBox="0 861 24 24" />
          <symbol fill="none" id="social-x" viewBox="0 0 24 24">
            <path
              d="M17.17,3h2.76l-6.03,7.62,7.09,10.38h-5.55l-4.35-6.29-4.98,6.29h-2.76l6.45-8.16L3,3h5.7l3.93,5.75,4.55-5.75ZM16.2,19.17h1.53L7.86,4.73h-1.64l9.98,14.44Z"
              fill="currentColor"
            />
          </symbol>
          <view id="social-x-view" viewBox="0 885 24 24" />
          <symbol fill="none" id="social-youtube" viewBox="0 0 24 24">
            <path
              d="M10 15L15.19 12L10 9V15ZM21.56 7.17C21.69 7.64 21.78 8.27 21.84 9.07C21.91 9.87 21.94 10.56 21.94 11.16L22 12C22 14.19 21.84 15.8 21.56 16.83C21.31 17.73 20.73 18.31 19.83 18.56C19.36 18.69 18.5 18.78 17.18 18.84C15.88 18.91 14.69 18.94 13.59 18.94L12 19C7.81 19 5.2 18.84 4.17 18.56C3.27 18.31 2.69 17.73 2.44 16.83C2.31 16.36 2.22 15.73 2.16 14.93C2.09 14.13 2.06 13.44 2.06 12.84L2 12C2 9.81 2.16 8.2 2.44 7.17C2.69 6.27 3.27 5.69 4.17 5.44C4.64 5.31 5.5 5.22 6.82 5.16C8.12 5.09 9.31 5.06 10.41 5.06L12 5C16.19 5 18.8 5.16 19.83 5.44C20.73 5.69 21.31 6.27 21.56 7.17Z"
              fill="currentColor"
            />
          </symbol>
          <view id="social-youtube-view" viewBox="0 909 24 24" />
        </svg>{" "}
      </div>
    </>
  );
}
