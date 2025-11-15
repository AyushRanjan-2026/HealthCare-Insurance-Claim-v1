var HealthCare = artifacts.require("./HealthCare.sol");
const TO_LAB_ADMIN_ADDRESS = "0x2FA06EAF709e4846da25162f10aBF6CbA33623a1"; // hard coded address from Ganache

module.exports = function(deployer) {
  deployer.deploy(HealthCare, TO_LAB_ADMIN_ADDRESS);
};
