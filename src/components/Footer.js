import React from "react";
import { MDBFooter } from "mdb-react-ui-kit";

const Footer = () => {
  return (
    <MDBFooter className="footer text-white">
      <div
        className="text-center p-3"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
      >
        © 2024 Copyright:
        <a className="text-white" href="https://github.com/mohammadh31">
          {" "}
          Mohammadhawaj.com
        </a>
      </div>
    </MDBFooter>
  );
};
export default Footer;
