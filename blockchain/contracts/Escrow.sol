// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Marketplace escrow (draft)
/// @notice The buyer locks the payment in the contract. Funds go to the seller
///         when the buyer confirms delivery, or back to the buyer on refund.
contract Escrow {
    enum Status { None, Paid, Released, Refunded }

    struct Order {
        address buyer;
        address seller;
        uint256 amount;
        Status status;
    }

    uint256 public nextOrderId;
    mapping(uint256 => Order) public orders;

    event OrderPaid(uint256 indexed orderId, address indexed buyer, address indexed seller, uint256 amount);
    event OrderReleased(uint256 indexed orderId);
    event OrderRefunded(uint256 indexed orderId);

    error InvalidSeller();
    error NoPayment();
    error NotBuyer();
    error NotSeller();
    error WrongStatus();
    error TransferFailed();

    /// @notice Buyer pays: the sent value is locked for `seller`.
    function pay(address seller) external payable returns (uint256 orderId) {
        if (seller == address(0) || seller == msg.sender) revert InvalidSeller();
        if (msg.value == 0) revert NoPayment();

        orderId = nextOrderId++;
        orders[orderId] = Order(msg.sender, seller, msg.value, Status.Paid);
        emit OrderPaid(orderId, msg.sender, seller, msg.value);
    }

    /// @notice Buyer confirms reception: funds are released to the seller.
    function confirmDelivery(uint256 orderId) external {
        Order storage o = orders[orderId];
        if (msg.sender != o.buyer) revert NotBuyer();
        if (o.status != Status.Paid) revert WrongStatus();

        o.status = Status.Released; // effects before interaction (no reentrancy)
        _send(o.seller, o.amount);
        emit OrderReleased(orderId);
    }

    /// @notice Seller cancels the sale: the buyer is refunded.
    function refund(uint256 orderId) external {
        Order storage o = orders[orderId];
        if (msg.sender != o.seller) revert NotSeller();
        if (o.status != Status.Paid) revert WrongStatus();

        o.status = Status.Refunded;
        _send(o.buyer, o.amount);
        emit OrderRefunded(orderId);
    }

    function _send(address to, uint256 amount) private {
        (bool ok, ) = payable(to).call{value: amount}("");
        if (!ok) revert TransferFailed();
    }
}
