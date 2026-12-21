window.BENCHMARK_DATA = {
  "lastUpdate": 1797873506346,
  "repoUrl": "https://github.com/ucan-wg/go-did-it",
  "entries": {
    "Go Benchmark": [
      {
        "commit": {
          "author": {
            "email": "batolettre@gmail.com",
            "name": "Michael Muré",
            "username": "MichaelMure"
          },
          "committer": {
            "email": "batolettre@gmail.com",
            "name": "Michael Muré",
            "username": "MichaelMure"
          },
          "distinct": true,
          "id": "2d8205f527e19d04c0ab8b05d1b18a08cdfcab1e",
          "message": "fix readme and bench workflow",
          "timestamp": "2026-09-12T13:34:28+02:00",
          "tree_id": "a9c78f68e5d4915454aa00bebdfc4d21535fc910",
          "url": "https://github.com/ucan-wg/go-did-it/commit/2d8205f527e19d04c0ab8b05d1b18a08cdfcab1e"
        },
        "date": 1789213150782,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it)",
            "value": 134.6,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "8967019 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 134.6,
            "unit": "ns/op",
            "extra": "8967019 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "8967019 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8967019 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it)",
            "value": 388.6,
            "unit": "ns/op\t     208 B/op\t       3 allocs/op",
            "extra": "3127148 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 388.6,
            "unit": "ns/op",
            "extra": "3127148 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 208,
            "unit": "B/op",
            "extra": "3127148 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3127148 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 20841,
            "unit": "ns/op\t      96 B/op\t       2 allocs/op",
            "extra": "57530 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 20841,
            "unit": "ns/op",
            "extra": "57530 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 96,
            "unit": "B/op",
            "extra": "57530 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "57530 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 19.68,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "54782805 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 19.68,
            "unit": "ns/op",
            "extra": "54782805 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "54782805 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "54782805 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 26.33,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "44564527 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 26.33,
            "unit": "ns/op",
            "extra": "44564527 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "44564527 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "44564527 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 24.54,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "49285586 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 24.54,
            "unit": "ns/op",
            "extra": "49285586 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "49285586 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "49285586 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 32.12,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "38720942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 32.12,
            "unit": "ns/op",
            "extra": "38720942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "38720942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "38720942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1296,
            "unit": "ns/op\t     656 B/op\t      17 allocs/op",
            "extra": "917842 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1296,
            "unit": "ns/op",
            "extra": "917842 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 656,
            "unit": "B/op",
            "extra": "917842 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "917842 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 795.9,
            "unit": "ns/op\t     240 B/op\t       4 allocs/op",
            "extra": "1503163 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 795.9,
            "unit": "ns/op",
            "extra": "1503163 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "1503163 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 4,
            "unit": "allocs/op",
            "extra": "1503163 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1707,
            "unit": "ns/op\t     936 B/op\t      25 allocs/op",
            "extra": "646089 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1707,
            "unit": "ns/op",
            "extra": "646089 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "646089 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "646089 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 22091,
            "unit": "ns/op\t     400 B/op\t       9 allocs/op",
            "extra": "53941 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 22091,
            "unit": "ns/op",
            "extra": "53941 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "53941 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "53941 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 2161,
            "unit": "ns/op\t    2304 B/op\t      25 allocs/op",
            "extra": "504379 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 2161,
            "unit": "ns/op",
            "extra": "504379 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2304,
            "unit": "B/op",
            "extra": "504379 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "504379 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1504,
            "unit": "ns/op\t     528 B/op\t       9 allocs/op",
            "extra": "748111 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1504,
            "unit": "ns/op",
            "extra": "748111 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 528,
            "unit": "B/op",
            "extra": "748111 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "748111 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 2658,
            "unit": "ns/op\t    2600 B/op\t      33 allocs/op",
            "extra": "426385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 2658,
            "unit": "ns/op",
            "extra": "426385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2600,
            "unit": "B/op",
            "extra": "426385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "426385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 22829,
            "unit": "ns/op\t     688 B/op\t      14 allocs/op",
            "extra": "52014 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 22829,
            "unit": "ns/op",
            "extra": "52014 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 688,
            "unit": "B/op",
            "extra": "52014 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "52014 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 25195,
            "unit": "ns/op\t     120 B/op\t       3 allocs/op",
            "extra": "47557 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 25195,
            "unit": "ns/op",
            "extra": "47557 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 120,
            "unit": "B/op",
            "extra": "47557 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "47557 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 60007,
            "unit": "ns/op\t      56 B/op\t       2 allocs/op",
            "extra": "19988 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 60007,
            "unit": "ns/op",
            "extra": "19988 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 56,
            "unit": "B/op",
            "extra": "19988 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "19988 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 59801,
            "unit": "ns/op\t      88 B/op\t       4 allocs/op",
            "extra": "20265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 59801,
            "unit": "ns/op",
            "extra": "20265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "20265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 4,
            "unit": "allocs/op",
            "extra": "20265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 25478,
            "unit": "ns/op\t     240 B/op\t       6 allocs/op",
            "extra": "46828 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 25478,
            "unit": "ns/op",
            "extra": "46828 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "46828 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "46828 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 60048,
            "unit": "ns/op\t      56 B/op\t       2 allocs/op",
            "extra": "20143 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 60048,
            "unit": "ns/op",
            "extra": "20143 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 56,
            "unit": "B/op",
            "extra": "20143 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "20143 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 15525,
            "unit": "ns/op\t    1000 B/op\t      18 allocs/op",
            "extra": "77284 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 15525,
            "unit": "ns/op",
            "extra": "77284 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1000,
            "unit": "B/op",
            "extra": "77284 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "77284 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 358.5,
            "unit": "ns/op\t     224 B/op\t       3 allocs/op",
            "extra": "3358705 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 358.5,
            "unit": "ns/op",
            "extra": "3358705 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 224,
            "unit": "B/op",
            "extra": "3358705 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3358705 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 8207,
            "unit": "ns/op\t     408 B/op\t       8 allocs/op",
            "extra": "143962 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 8207,
            "unit": "ns/op",
            "extra": "143962 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 408,
            "unit": "B/op",
            "extra": "143962 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "143962 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 37.73,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "30808834 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 37.73,
            "unit": "ns/op",
            "extra": "30808834 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "30808834 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "30808834 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 14737,
            "unit": "ns/op\t     520 B/op\t      10 allocs/op",
            "extra": "80215 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 14737,
            "unit": "ns/op",
            "extra": "80215 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 520,
            "unit": "B/op",
            "extra": "80215 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "80215 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 2072,
            "unit": "ns/op\t    1064 B/op\t      25 allocs/op",
            "extra": "547873 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 2072,
            "unit": "ns/op",
            "extra": "547873 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1064,
            "unit": "B/op",
            "extra": "547873 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "547873 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1362,
            "unit": "ns/op\t     704 B/op\t      12 allocs/op",
            "extra": "790564 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1362,
            "unit": "ns/op",
            "extra": "790564 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 704,
            "unit": "B/op",
            "extra": "790564 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "790564 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 4341,
            "unit": "ns/op\t    2016 B/op\t      48 allocs/op",
            "extra": "272268 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 4341,
            "unit": "ns/op",
            "extra": "272268 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 2016,
            "unit": "B/op",
            "extra": "272268 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 48,
            "unit": "allocs/op",
            "extra": "272268 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 17773,
            "unit": "ns/op\t    1440 B/op\t      29 allocs/op",
            "extra": "67164 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 17773,
            "unit": "ns/op",
            "extra": "67164 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1440,
            "unit": "B/op",
            "extra": "67164 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "67164 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 3131,
            "unit": "ns/op\t    3032 B/op\t      34 allocs/op",
            "extra": "353478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 3131,
            "unit": "ns/op",
            "extra": "353478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 3032,
            "unit": "B/op",
            "extra": "353478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "353478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 2323,
            "unit": "ns/op\t    1104 B/op\t      17 allocs/op",
            "extra": "487339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 2323,
            "unit": "ns/op",
            "extra": "487339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1104,
            "unit": "B/op",
            "extra": "487339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "487339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 5488,
            "unit": "ns/op\t    4064 B/op\t      57 allocs/op",
            "extra": "209298 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 5488,
            "unit": "ns/op",
            "extra": "209298 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 4064,
            "unit": "B/op",
            "extra": "209298 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "209298 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 18929,
            "unit": "ns/op\t    1952 B/op\t      34 allocs/op",
            "extra": "62427 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 18929,
            "unit": "ns/op",
            "extra": "62427 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1952,
            "unit": "B/op",
            "extra": "62427 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "62427 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 35953,
            "unit": "ns/op\t    6519 B/op\t      67 allocs/op",
            "extra": "33279 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 35953,
            "unit": "ns/op",
            "extra": "33279 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 6519,
            "unit": "B/op",
            "extra": "33279 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 67,
            "unit": "allocs/op",
            "extra": "33279 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 81633,
            "unit": "ns/op\t    1200 B/op\t      20 allocs/op",
            "extra": "14652 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 81633,
            "unit": "ns/op",
            "extra": "14652 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1200,
            "unit": "B/op",
            "extra": "14652 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "14652 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 81969,
            "unit": "ns/op\t    1232 B/op\t      22 allocs/op",
            "extra": "14623 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 81969,
            "unit": "ns/op",
            "extra": "14623 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "14623 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "14623 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 36511,
            "unit": "ns/op\t    6968 B/op\t      75 allocs/op",
            "extra": "33112 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 36511,
            "unit": "ns/op",
            "extra": "33112 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 6968,
            "unit": "B/op",
            "extra": "33112 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 75,
            "unit": "allocs/op",
            "extra": "33112 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 81426,
            "unit": "ns/op\t     760 B/op\t      13 allocs/op",
            "extra": "14733 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 81426,
            "unit": "ns/op",
            "extra": "14733 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 760,
            "unit": "B/op",
            "extra": "14733 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "14733 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 76397,
            "unit": "ns/op\t    1232 B/op\t      18 allocs/op",
            "extra": "15669 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 76397,
            "unit": "ns/op",
            "extra": "15669 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "15669 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "15669 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 145575,
            "unit": "ns/op\t    1200 B/op\t      21 allocs/op",
            "extra": "7965 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 145575,
            "unit": "ns/op",
            "extra": "7965 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1200,
            "unit": "B/op",
            "extra": "7965 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "7965 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 1106,
            "unit": "ns/op\t     344 B/op\t       6 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 1106,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 344,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 40762,
            "unit": "ns/op\t     544 B/op\t      11 allocs/op",
            "extra": "29400 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 40762,
            "unit": "ns/op",
            "extra": "29400 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 544,
            "unit": "B/op",
            "extra": "29400 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "29400 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 52.44,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "22724552 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 52.44,
            "unit": "ns/op",
            "extra": "22724552 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "22724552 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "22724552 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 144512,
            "unit": "ns/op\t     672 B/op\t      13 allocs/op",
            "extra": "8282 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 144512,
            "unit": "ns/op",
            "extra": "8282 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 672,
            "unit": "B/op",
            "extra": "8282 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "8282 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2929,
            "unit": "ns/op\t    1192 B/op\t      28 allocs/op",
            "extra": "391490 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2929,
            "unit": "ns/op",
            "extra": "391490 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1192,
            "unit": "B/op",
            "extra": "391490 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "391490 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2159,
            "unit": "ns/op\t     776 B/op\t      15 allocs/op",
            "extra": "519721 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2159,
            "unit": "ns/op",
            "extra": "519721 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "519721 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "519721 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 5265,
            "unit": "ns/op\t    2240 B/op\t      51 allocs/op",
            "extra": "223233 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 5265,
            "unit": "ns/op",
            "extra": "223233 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2240,
            "unit": "B/op",
            "extra": "223233 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "223233 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 149242,
            "unit": "ns/op\t    1728 B/op\t      35 allocs/op",
            "extra": "8102 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 149242,
            "unit": "ns/op",
            "extra": "8102 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "8102 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "8102 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 4017,
            "unit": "ns/op\t    3192 B/op\t      37 allocs/op",
            "extra": "293599 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 4017,
            "unit": "ns/op",
            "extra": "293599 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 3192,
            "unit": "B/op",
            "extra": "293599 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 37,
            "unit": "allocs/op",
            "extra": "293599 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 3267,
            "unit": "ns/op\t    1240 B/op\t      20 allocs/op",
            "extra": "356139 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 3267,
            "unit": "ns/op",
            "extra": "356139 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1240,
            "unit": "B/op",
            "extra": "356139 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "356139 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 6880,
            "unit": "ns/op\t    4864 B/op\t      61 allocs/op",
            "extra": "171390 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 6880,
            "unit": "ns/op",
            "extra": "171390 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 4864,
            "unit": "B/op",
            "extra": "171390 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "171390 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 151536,
            "unit": "ns/op\t    2352 B/op\t      40 allocs/op",
            "extra": "7842 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 151536,
            "unit": "ns/op",
            "extra": "7842 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2352,
            "unit": "B/op",
            "extra": "7842 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "7842 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 232634,
            "unit": "ns/op\t    6864 B/op\t      69 allocs/op",
            "extra": "5140 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 232634,
            "unit": "ns/op",
            "extra": "5140 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 6864,
            "unit": "B/op",
            "extra": "5140 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 69,
            "unit": "allocs/op",
            "extra": "5140 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 694238,
            "unit": "ns/op\t    1624 B/op\t      28 allocs/op",
            "extra": "1725 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 694238,
            "unit": "ns/op",
            "extra": "1725 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1624,
            "unit": "B/op",
            "extra": "1725 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "1725 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 694719,
            "unit": "ns/op\t    1656 B/op\t      30 allocs/op",
            "extra": "1723 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 694719,
            "unit": "ns/op",
            "extra": "1723 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1656,
            "unit": "B/op",
            "extra": "1723 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "1723 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 233329,
            "unit": "ns/op\t    7360 B/op\t      77 allocs/op",
            "extra": "5037 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 233329,
            "unit": "ns/op",
            "extra": "5037 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 7360,
            "unit": "B/op",
            "extra": "5037 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 77,
            "unit": "allocs/op",
            "extra": "5037 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 692661,
            "unit": "ns/op\t    1136 B/op\t      21 allocs/op",
            "extra": "1730 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 692661,
            "unit": "ns/op",
            "extra": "1730 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1136,
            "unit": "B/op",
            "extra": "1730 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "1730 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 642163,
            "unit": "ns/op\t    1728 B/op\t      30 allocs/op",
            "extra": "1872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 642163,
            "unit": "ns/op",
            "extra": "1872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "1872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "1872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 658137,
            "unit": "ns/op\t    1600 B/op\t      22 allocs/op",
            "extra": "1814 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 658137,
            "unit": "ns/op",
            "extra": "1814 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1600,
            "unit": "B/op",
            "extra": "1814 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "1814 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2190,
            "unit": "ns/op\t     488 B/op\t       6 allocs/op",
            "extra": "528493 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2190,
            "unit": "ns/op",
            "extra": "528493 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 488,
            "unit": "B/op",
            "extra": "528493 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "528493 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 206930,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "5797 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 206930,
            "unit": "ns/op",
            "extra": "5797 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "5797 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "5797 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 81.47,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "14696089 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 81.47,
            "unit": "ns/op",
            "extra": "14696089 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "14696089 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "14696089 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 658125,
            "unit": "ns/op\t     896 B/op\t      13 allocs/op",
            "extra": "1815 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 658125,
            "unit": "ns/op",
            "extra": "1815 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "1815 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "1815 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 4034,
            "unit": "ns/op\t    1352 B/op\t      28 allocs/op",
            "extra": "291654 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 4034,
            "unit": "ns/op",
            "extra": "291654 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1352,
            "unit": "B/op",
            "extra": "291654 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "291654 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3265,
            "unit": "ns/op\t     936 B/op\t      15 allocs/op",
            "extra": "356071 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3265,
            "unit": "ns/op",
            "extra": "356071 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "356071 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "356071 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 6936,
            "unit": "ns/op\t    2528 B/op\t      51 allocs/op",
            "extra": "174478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 6936,
            "unit": "ns/op",
            "extra": "174478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2528,
            "unit": "B/op",
            "extra": "174478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "174478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 664015,
            "unit": "ns/op\t    2208 B/op\t      35 allocs/op",
            "extra": "1807 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 664015,
            "unit": "ns/op",
            "extra": "1807 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2208,
            "unit": "B/op",
            "extra": "1807 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "1807 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 5564,
            "unit": "ns/op\t    3928 B/op\t      38 allocs/op",
            "extra": "211898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 5564,
            "unit": "ns/op",
            "extra": "211898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 3928,
            "unit": "B/op",
            "extra": "211898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 38,
            "unit": "allocs/op",
            "extra": "211898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 4579,
            "unit": "ns/op\t    1496 B/op\t      20 allocs/op",
            "extra": "252994 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 4579,
            "unit": "ns/op",
            "extra": "252994 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1496,
            "unit": "B/op",
            "extra": "252994 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "252994 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 8558,
            "unit": "ns/op\t    5216 B/op\t      61 allocs/op",
            "extra": "138592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 8558,
            "unit": "ns/op",
            "extra": "138592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 5216,
            "unit": "B/op",
            "extra": "138592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "138592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 667342,
            "unit": "ns/op\t    2960 B/op\t      40 allocs/op",
            "extra": "1790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 667342,
            "unit": "ns/op",
            "extra": "1790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2960,
            "unit": "B/op",
            "extra": "1790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "1790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 856829,
            "unit": "ns/op\t    7648 B/op\t      70 allocs/op",
            "extra": "1386 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 856829,
            "unit": "ns/op",
            "extra": "1386 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 7648,
            "unit": "B/op",
            "extra": "1386 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 70,
            "unit": "allocs/op",
            "extra": "1386 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3196783,
            "unit": "ns/op\t    2104 B/op\t      28 allocs/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3196783,
            "unit": "ns/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2104,
            "unit": "B/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3200175,
            "unit": "ns/op\t    2136 B/op\t      30 allocs/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3200175,
            "unit": "ns/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2136,
            "unit": "B/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 858903,
            "unit": "ns/op\t    8208 B/op\t      78 allocs/op",
            "extra": "1395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 858903,
            "unit": "ns/op",
            "extra": "1395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 8208,
            "unit": "B/op",
            "extra": "1395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 78,
            "unit": "allocs/op",
            "extra": "1395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3194842,
            "unit": "ns/op\t    1568 B/op\t      21 allocs/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3194842,
            "unit": "ns/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1568,
            "unit": "B/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3114816,
            "unit": "ns/op\t    2369 B/op\t      30 allocs/op",
            "extra": "385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3114816,
            "unit": "ns/op",
            "extra": "385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2369,
            "unit": "B/op",
            "extra": "385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 61186860,
            "unit": "ns/op\t  523894 B/op\t    4861 allocs/op",
            "extra": "36 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 61186860,
            "unit": "ns/op",
            "extra": "36 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 523894,
            "unit": "B/op",
            "extra": "36 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 4861,
            "unit": "allocs/op",
            "extra": "36 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2695,
            "unit": "ns/op\t    1896 B/op\t      33 allocs/op",
            "extra": "434778 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2695,
            "unit": "ns/op",
            "extra": "434778 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1896,
            "unit": "B/op",
            "extra": "434778 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "434778 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1123,
            "unit": "ns/op\t     640 B/op\t       7 allocs/op",
            "extra": "939668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1123,
            "unit": "ns/op",
            "extra": "939668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 640,
            "unit": "B/op",
            "extra": "939668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "939668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 17415,
            "unit": "ns/op\t   12760 B/op\t     109 allocs/op",
            "extra": "61297 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 17415,
            "unit": "ns/op",
            "extra": "61297 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 12760,
            "unit": "B/op",
            "extra": "61297 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 109,
            "unit": "allocs/op",
            "extra": "61297 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 157382,
            "unit": "ns/op\t   15472 B/op\t     105 allocs/op",
            "extra": "7414 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 157382,
            "unit": "ns/op",
            "extra": "7414 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 15472,
            "unit": "B/op",
            "extra": "7414 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 105,
            "unit": "allocs/op",
            "extra": "7414 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4330,
            "unit": "ns/op\t    4664 B/op\t      43 allocs/op",
            "extra": "268827 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4330,
            "unit": "ns/op",
            "extra": "268827 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 4664,
            "unit": "B/op",
            "extra": "268827 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 43,
            "unit": "allocs/op",
            "extra": "268827 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3168,
            "unit": "ns/op\t    1552 B/op\t      12 allocs/op",
            "extra": "357510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3168,
            "unit": "ns/op",
            "extra": "357510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1552,
            "unit": "B/op",
            "extra": "357510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "357510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 21423,
            "unit": "ns/op\t   19872 B/op\t     119 allocs/op",
            "extra": "55744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 21423,
            "unit": "ns/op",
            "extra": "55744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 19872,
            "unit": "B/op",
            "extra": "55744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "55744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 164828,
            "unit": "ns/op\t   18672 B/op\t     110 allocs/op",
            "extra": "7087 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 164828,
            "unit": "ns/op",
            "extra": "7087 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 18672,
            "unit": "B/op",
            "extra": "7087 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 110,
            "unit": "allocs/op",
            "extra": "7087 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1121248,
            "unit": "ns/op\t     728 B/op\t       6 allocs/op",
            "extra": "1072 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1121248,
            "unit": "ns/op",
            "extra": "1072 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 728,
            "unit": "B/op",
            "extra": "1072 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1072 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 34092,
            "unit": "ns/op\t    1592 B/op\t      13 allocs/op",
            "extra": "35032 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 34092,
            "unit": "ns/op",
            "extra": "35032 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1592,
            "unit": "B/op",
            "extra": "35032 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "35032 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 323606355,
            "unit": "ns/op\t 1771832 B/op\t   11228 allocs/op",
            "extra": "10 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 323606355,
            "unit": "ns/op",
            "extra": "10 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1771832,
            "unit": "B/op",
            "extra": "10 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 11228,
            "unit": "allocs/op",
            "extra": "10 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 5e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 5e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2876,
            "unit": "ns/op\t    2280 B/op\t      33 allocs/op",
            "extra": "389887 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2876,
            "unit": "ns/op",
            "extra": "389887 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2280,
            "unit": "B/op",
            "extra": "389887 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "389887 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1167,
            "unit": "ns/op\t     768 B/op\t       7 allocs/op",
            "extra": "908241 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1167,
            "unit": "ns/op",
            "extra": "908241 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 768,
            "unit": "B/op",
            "extra": "908241 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "908241 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 22464,
            "unit": "ns/op\t   18912 B/op\t     110 allocs/op",
            "extra": "53120 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 22464,
            "unit": "ns/op",
            "extra": "53120 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 18912,
            "unit": "B/op",
            "extra": "53120 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 110,
            "unit": "allocs/op",
            "extra": "53120 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 347930,
            "unit": "ns/op\t   44672 B/op\t     156 allocs/op",
            "extra": "3378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 347930,
            "unit": "ns/op",
            "extra": "3378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44672,
            "unit": "B/op",
            "extra": "3378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 156,
            "unit": "allocs/op",
            "extra": "3378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4984,
            "unit": "ns/op\t    6232 B/op\t      44 allocs/op",
            "extra": "230600 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4984,
            "unit": "ns/op",
            "extra": "230600 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6232,
            "unit": "B/op",
            "extra": "230600 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "230600 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3842,
            "unit": "ns/op\t    1968 B/op\t      12 allocs/op",
            "extra": "305989 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3842,
            "unit": "ns/op",
            "extra": "305989 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1968,
            "unit": "B/op",
            "extra": "305989 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "305989 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 28887,
            "unit": "ns/op\t   31384 B/op\t     125 allocs/op",
            "extra": "41125 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 28887,
            "unit": "ns/op",
            "extra": "41125 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 31384,
            "unit": "B/op",
            "extra": "41125 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 125,
            "unit": "allocs/op",
            "extra": "41125 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 358811,
            "unit": "ns/op\t   49504 B/op\t     161 allocs/op",
            "extra": "3265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 358811,
            "unit": "ns/op",
            "extra": "3265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 49504,
            "unit": "B/op",
            "extra": "3265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 161,
            "unit": "allocs/op",
            "extra": "3265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3206789,
            "unit": "ns/op\t   28744 B/op\t      57 allocs/op",
            "extra": "372 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3206789,
            "unit": "ns/op",
            "extra": "372 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 28744,
            "unit": "B/op",
            "extra": "372 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "372 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 145202,
            "unit": "ns/op\t   44328 B/op\t      97 allocs/op",
            "extra": "7840 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 145202,
            "unit": "ns/op",
            "extra": "7840 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44328,
            "unit": "B/op",
            "extra": "7840 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 97,
            "unit": "allocs/op",
            "extra": "7840 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 635918787,
            "unit": "ns/op\t 2185634 B/op\t   10402 allocs/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 635918787,
            "unit": "ns/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2185634,
            "unit": "B/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 10402,
            "unit": "allocs/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 5e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 5e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3030,
            "unit": "ns/op\t    2696 B/op\t      33 allocs/op",
            "extra": "382656 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3030,
            "unit": "ns/op",
            "extra": "382656 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2696,
            "unit": "B/op",
            "extra": "382656 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "382656 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1203,
            "unit": "ns/op\t     896 B/op\t       7 allocs/op",
            "extra": "901930 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1203,
            "unit": "ns/op",
            "extra": "901930 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "901930 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "901930 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 28190,
            "unit": "ns/op\t   25232 B/op\t     114 allocs/op",
            "extra": "43058 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 28190,
            "unit": "ns/op",
            "extra": "43058 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 25232,
            "unit": "B/op",
            "extra": "43058 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 114,
            "unit": "allocs/op",
            "extra": "43058 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 589331,
            "unit": "ns/op\t   62640 B/op\t     164 allocs/op",
            "extra": "1992 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 589331,
            "unit": "ns/op",
            "extra": "1992 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62640,
            "unit": "B/op",
            "extra": "1992 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 164,
            "unit": "allocs/op",
            "extra": "1992 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 5331,
            "unit": "ns/op\t    6904 B/op\t      44 allocs/op",
            "extra": "217491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 5331,
            "unit": "ns/op",
            "extra": "217491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6904,
            "unit": "B/op",
            "extra": "217491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "217491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4533,
            "unit": "ns/op\t    2480 B/op\t      12 allocs/op",
            "extra": "259580 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4533,
            "unit": "ns/op",
            "extra": "259580 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2480,
            "unit": "B/op",
            "extra": "259580 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "259580 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 35023,
            "unit": "ns/op\t   38104 B/op\t     125 allocs/op",
            "extra": "34360 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 35023,
            "unit": "ns/op",
            "extra": "34360 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38104,
            "unit": "B/op",
            "extra": "34360 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 125,
            "unit": "allocs/op",
            "extra": "34360 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 604703,
            "unit": "ns/op\t   69200 B/op\t     171 allocs/op",
            "extra": "1944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 604703,
            "unit": "ns/op",
            "extra": "1944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 69200,
            "unit": "B/op",
            "extra": "1944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 171,
            "unit": "allocs/op",
            "extra": "1944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 6759520,
            "unit": "ns/op\t   38232 B/op\t      57 allocs/op",
            "extra": "176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 6759520,
            "unit": "ns/op",
            "extra": "176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38232,
            "unit": "B/op",
            "extra": "176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 247825,
            "unit": "ns/op\t   62904 B/op\t     105 allocs/op",
            "extra": "4642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 247825,
            "unit": "ns/op",
            "extra": "4642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62904,
            "unit": "B/op",
            "extra": "4642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 105,
            "unit": "allocs/op",
            "extra": "4642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 34780,
            "unit": "ns/op\t     160 B/op\t       5 allocs/op",
            "extra": "34454 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 34780,
            "unit": "ns/op",
            "extra": "34454 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 160,
            "unit": "B/op",
            "extra": "34454 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "34454 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 35.05,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "34407562 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 35.05,
            "unit": "ns/op",
            "extra": "34407562 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "34407562 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "34407562 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 10525,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "113739 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 10525,
            "unit": "ns/op",
            "extra": "113739 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "113739 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "113739 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 25.59,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "46059140 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 25.59,
            "unit": "ns/op",
            "extra": "46059140 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "46059140 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "46059140 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 51.34,
            "unit": "ns/op\t      40 B/op\t       2 allocs/op",
            "extra": "23617086 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 51.34,
            "unit": "ns/op",
            "extra": "23617086 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 40,
            "unit": "B/op",
            "extra": "23617086 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "23617086 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1734,
            "unit": "ns/op\t     912 B/op\t      23 allocs/op",
            "extra": "655083 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1734,
            "unit": "ns/op",
            "extra": "655083 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 912,
            "unit": "B/op",
            "extra": "655083 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "655083 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1156,
            "unit": "ns/op\t     352 B/op\t       6 allocs/op",
            "extra": "935278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1156,
            "unit": "ns/op",
            "extra": "935278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "935278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "935278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 38386,
            "unit": "ns/op\t    1944 B/op\t      47 allocs/op",
            "extra": "31184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 38386,
            "unit": "ns/op",
            "extra": "31184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1944,
            "unit": "B/op",
            "extra": "31184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 47,
            "unit": "allocs/op",
            "extra": "31184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1952,
            "unit": "ns/op\t     576 B/op\t      13 allocs/op",
            "extra": "588434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1952,
            "unit": "ns/op",
            "extra": "588434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 576,
            "unit": "B/op",
            "extra": "588434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "588434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 2833,
            "unit": "ns/op\t    2864 B/op\t      32 allocs/op",
            "extra": "384554 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 2833,
            "unit": "ns/op",
            "extra": "384554 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 2864,
            "unit": "B/op",
            "extra": "384554 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "384554 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 2064,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "557046 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 2064,
            "unit": "ns/op",
            "extra": "557046 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "557046 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "557046 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 39893,
            "unit": "ns/op\t    3976 B/op\t      56 allocs/op",
            "extra": "30117 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 39893,
            "unit": "ns/op",
            "extra": "30117 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 3976,
            "unit": "B/op",
            "extra": "30117 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 56,
            "unit": "allocs/op",
            "extra": "30117 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 3184,
            "unit": "ns/op\t    1072 B/op\t      18 allocs/op",
            "extra": "354501 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 3184,
            "unit": "ns/op",
            "extra": "354501 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1072,
            "unit": "B/op",
            "extra": "354501 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "354501 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 39218,
            "unit": "ns/op\t    1792 B/op\t      33 allocs/op",
            "extra": "30333 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 39218,
            "unit": "ns/op",
            "extra": "30333 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1792,
            "unit": "B/op",
            "extra": "30333 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "30333 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 147374,
            "unit": "ns/op\t     784 B/op\t      16 allocs/op",
            "extra": "7810 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 147374,
            "unit": "ns/op",
            "extra": "7810 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 784,
            "unit": "B/op",
            "extra": "7810 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 16,
            "unit": "allocs/op",
            "extra": "7810 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 148406,
            "unit": "ns/op\t     816 B/op\t      18 allocs/op",
            "extra": "8107 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 148406,
            "unit": "ns/op",
            "extra": "8107 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 816,
            "unit": "B/op",
            "extra": "8107 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "8107 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 39282,
            "unit": "ns/op\t    1808 B/op\t      33 allocs/op",
            "extra": "30416 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 39282,
            "unit": "ns/op",
            "extra": "30416 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1808,
            "unit": "B/op",
            "extra": "30416 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "30416 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 150392,
            "unit": "ns/op\t     848 B/op\t      17 allocs/op",
            "extra": "8076 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 150392,
            "unit": "ns/op",
            "extra": "8076 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 848,
            "unit": "B/op",
            "extra": "8076 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "8076 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 133844,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "8985 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 133844,
            "unit": "ns/op",
            "extra": "8985 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "8985 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8985 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 52060,
            "unit": "ns/op\t     240 B/op\t       7 allocs/op",
            "extra": "23077 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 52060,
            "unit": "ns/op",
            "extra": "23077 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "23077 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "23077 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 47.56,
            "unit": "ns/op\t     144 B/op\t       1 allocs/op",
            "extra": "21499794 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 47.56,
            "unit": "ns/op",
            "extra": "21499794 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 144,
            "unit": "B/op",
            "extra": "21499794 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "21499794 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 62.55,
            "unit": "ns/op\t     104 B/op\t       3 allocs/op",
            "extra": "18323491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 62.55,
            "unit": "ns/op",
            "extra": "18323491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 104,
            "unit": "B/op",
            "extra": "18323491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "18323491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 27.32,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "45945501 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 27.32,
            "unit": "ns/op",
            "extra": "45945501 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "45945501 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "45945501 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 51763,
            "unit": "ns/op\t     200 B/op\t       5 allocs/op",
            "extra": "23082 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 51763,
            "unit": "ns/op",
            "extra": "23082 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 200,
            "unit": "B/op",
            "extra": "23082 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "23082 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1382,
            "unit": "ns/op\t     776 B/op\t      17 allocs/op",
            "extra": "750738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1382,
            "unit": "ns/op",
            "extra": "750738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "750738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "750738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 882.3,
            "unit": "ns/op\t     320 B/op\t       6 allocs/op",
            "extra": "1367872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 882.3,
            "unit": "ns/op",
            "extra": "1367872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 320,
            "unit": "B/op",
            "extra": "1367872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1367872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1867,
            "unit": "ns/op\t     960 B/op\t      24 allocs/op",
            "extra": "621826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1867,
            "unit": "ns/op",
            "extra": "621826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 960,
            "unit": "B/op",
            "extra": "621826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 24,
            "unit": "allocs/op",
            "extra": "621826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 53277,
            "unit": "ns/op\t     512 B/op\t      12 allocs/op",
            "extra": "22549 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 53277,
            "unit": "ns/op",
            "extra": "22549 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 512,
            "unit": "B/op",
            "extra": "22549 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "22549 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 2182,
            "unit": "ns/op\t    2424 B/op\t      25 allocs/op",
            "extra": "526002 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 2182,
            "unit": "ns/op",
            "extra": "526002 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2424,
            "unit": "B/op",
            "extra": "526002 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "526002 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1604,
            "unit": "ns/op\t     608 B/op\t      11 allocs/op",
            "extra": "704232 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1604,
            "unit": "ns/op",
            "extra": "704232 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 608,
            "unit": "B/op",
            "extra": "704232 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "704232 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 2681,
            "unit": "ns/op\t    2624 B/op\t      32 allocs/op",
            "extra": "431841 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 2681,
            "unit": "ns/op",
            "extra": "431841 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2624,
            "unit": "B/op",
            "extra": "431841 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "431841 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 53860,
            "unit": "ns/op\t     800 B/op\t      17 allocs/op",
            "extra": "22237 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 53860,
            "unit": "ns/op",
            "extra": "22237 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 800,
            "unit": "B/op",
            "extra": "22237 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "22237 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 51767,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "23205 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 51767,
            "unit": "ns/op",
            "extra": "23205 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "23205 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "23205 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "batolettre@gmail.com",
            "name": "Michael Muré",
            "username": "MichaelMure"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9b77f1bb49381bf451ee32db14d5274e6b44cc9c",
          "message": "Merge pull request #3 from ucan-wg/dependabot/go_modules/go_modules-a3c8a40308\n\nbuild(deps): bump golang.org/x/crypto from 0.50.0 to 0.52.0 in the go_modules group across 1 directory",
          "timestamp": "2026-09-30T12:32:22+02:00",
          "tree_id": "a74961b0fa8bc7c6f8e2301687e33fb53963f701",
          "url": "https://github.com/ucan-wg/go-did-it/commit/9b77f1bb49381bf451ee32db14d5274e6b44cc9c"
        },
        "date": 1790764658697,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it)",
            "value": 133.4,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "8893166 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 133.4,
            "unit": "ns/op",
            "extra": "8893166 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "8893166 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8893166 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it)",
            "value": 420.9,
            "unit": "ns/op\t     208 B/op\t       3 allocs/op",
            "extra": "3098853 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 420.9,
            "unit": "ns/op",
            "extra": "3098853 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 208,
            "unit": "B/op",
            "extra": "3098853 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3098853 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 20914,
            "unit": "ns/op\t      96 B/op\t       2 allocs/op",
            "extra": "54474 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 20914,
            "unit": "ns/op",
            "extra": "54474 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 96,
            "unit": "B/op",
            "extra": "54474 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "54474 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 19.9,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "59738277 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 19.9,
            "unit": "ns/op",
            "extra": "59738277 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "59738277 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "59738277 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 25.7,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "47188156 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 25.7,
            "unit": "ns/op",
            "extra": "47188156 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "47188156 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "47188156 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 25.24,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "47247686 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 25.24,
            "unit": "ns/op",
            "extra": "47247686 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "47247686 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "47247686 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 30.89,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "38063944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 30.89,
            "unit": "ns/op",
            "extra": "38063944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "38063944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "38063944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1280,
            "unit": "ns/op\t     656 B/op\t      17 allocs/op",
            "extra": "793137 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1280,
            "unit": "ns/op",
            "extra": "793137 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 656,
            "unit": "B/op",
            "extra": "793137 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "793137 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 788,
            "unit": "ns/op\t     240 B/op\t       4 allocs/op",
            "extra": "1517630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 788,
            "unit": "ns/op",
            "extra": "1517630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "1517630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 4,
            "unit": "allocs/op",
            "extra": "1517630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1771,
            "unit": "ns/op\t     936 B/op\t      25 allocs/op",
            "extra": "641708 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1771,
            "unit": "ns/op",
            "extra": "641708 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "641708 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "641708 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 22072,
            "unit": "ns/op\t     400 B/op\t       9 allocs/op",
            "extra": "53295 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 22072,
            "unit": "ns/op",
            "extra": "53295 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "53295 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "53295 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 2097,
            "unit": "ns/op\t    2304 B/op\t      25 allocs/op",
            "extra": "534160 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 2097,
            "unit": "ns/op",
            "extra": "534160 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2304,
            "unit": "B/op",
            "extra": "534160 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "534160 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1467,
            "unit": "ns/op\t     528 B/op\t       9 allocs/op",
            "extra": "763489 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1467,
            "unit": "ns/op",
            "extra": "763489 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 528,
            "unit": "B/op",
            "extra": "763489 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "763489 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 2564,
            "unit": "ns/op\t    2600 B/op\t      33 allocs/op",
            "extra": "437023 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 2564,
            "unit": "ns/op",
            "extra": "437023 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2600,
            "unit": "B/op",
            "extra": "437023 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "437023 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 22729,
            "unit": "ns/op\t     688 B/op\t      14 allocs/op",
            "extra": "52395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 22729,
            "unit": "ns/op",
            "extra": "52395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 688,
            "unit": "B/op",
            "extra": "52395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "52395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 25239,
            "unit": "ns/op\t     120 B/op\t       3 allocs/op",
            "extra": "47458 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 25239,
            "unit": "ns/op",
            "extra": "47458 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 120,
            "unit": "B/op",
            "extra": "47458 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "47458 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 59971,
            "unit": "ns/op\t      56 B/op\t       2 allocs/op",
            "extra": "19960 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 59971,
            "unit": "ns/op",
            "extra": "19960 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 56,
            "unit": "B/op",
            "extra": "19960 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "19960 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 59937,
            "unit": "ns/op\t      88 B/op\t       4 allocs/op",
            "extra": "20176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 59937,
            "unit": "ns/op",
            "extra": "20176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "20176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 4,
            "unit": "allocs/op",
            "extra": "20176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 25398,
            "unit": "ns/op\t     240 B/op\t       6 allocs/op",
            "extra": "47065 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 25398,
            "unit": "ns/op",
            "extra": "47065 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "47065 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "47065 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 59599,
            "unit": "ns/op\t      56 B/op\t       2 allocs/op",
            "extra": "20138 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 59599,
            "unit": "ns/op",
            "extra": "20138 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 56,
            "unit": "B/op",
            "extra": "20138 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "20138 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 15493,
            "unit": "ns/op\t    1000 B/op\t      18 allocs/op",
            "extra": "75441 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 15493,
            "unit": "ns/op",
            "extra": "75441 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1000,
            "unit": "B/op",
            "extra": "75441 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "75441 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 356.8,
            "unit": "ns/op\t     224 B/op\t       3 allocs/op",
            "extra": "3352350 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 356.8,
            "unit": "ns/op",
            "extra": "3352350 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 224,
            "unit": "B/op",
            "extra": "3352350 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3352350 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 8195,
            "unit": "ns/op\t     408 B/op\t       8 allocs/op",
            "extra": "143977 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 8195,
            "unit": "ns/op",
            "extra": "143977 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 408,
            "unit": "B/op",
            "extra": "143977 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "143977 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 39.19,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "30993218 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 39.19,
            "unit": "ns/op",
            "extra": "30993218 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "30993218 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "30993218 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 14765,
            "unit": "ns/op\t     520 B/op\t      10 allocs/op",
            "extra": "80355 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 14765,
            "unit": "ns/op",
            "extra": "80355 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 520,
            "unit": "B/op",
            "extra": "80355 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "80355 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 2030,
            "unit": "ns/op\t    1064 B/op\t      25 allocs/op",
            "extra": "568783 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 2030,
            "unit": "ns/op",
            "extra": "568783 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1064,
            "unit": "B/op",
            "extra": "568783 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "568783 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1323,
            "unit": "ns/op\t     704 B/op\t      12 allocs/op",
            "extra": "850227 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1323,
            "unit": "ns/op",
            "extra": "850227 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 704,
            "unit": "B/op",
            "extra": "850227 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "850227 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 4191,
            "unit": "ns/op\t    2016 B/op\t      48 allocs/op",
            "extra": "279252 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 4191,
            "unit": "ns/op",
            "extra": "279252 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 2016,
            "unit": "B/op",
            "extra": "279252 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 48,
            "unit": "allocs/op",
            "extra": "279252 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 17656,
            "unit": "ns/op\t    1440 B/op\t      29 allocs/op",
            "extra": "67447 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 17656,
            "unit": "ns/op",
            "extra": "67447 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1440,
            "unit": "B/op",
            "extra": "67447 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "67447 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 3044,
            "unit": "ns/op\t    3032 B/op\t      34 allocs/op",
            "extra": "373358 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 3044,
            "unit": "ns/op",
            "extra": "373358 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 3032,
            "unit": "B/op",
            "extra": "373358 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "373358 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 2242,
            "unit": "ns/op\t    1104 B/op\t      17 allocs/op",
            "extra": "506342 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 2242,
            "unit": "ns/op",
            "extra": "506342 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1104,
            "unit": "B/op",
            "extra": "506342 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "506342 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 5400,
            "unit": "ns/op\t    4064 B/op\t      57 allocs/op",
            "extra": "219986 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 5400,
            "unit": "ns/op",
            "extra": "219986 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 4064,
            "unit": "B/op",
            "extra": "219986 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "219986 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 18936,
            "unit": "ns/op\t    1952 B/op\t      34 allocs/op",
            "extra": "62896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 18936,
            "unit": "ns/op",
            "extra": "62896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1952,
            "unit": "B/op",
            "extra": "62896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "62896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 36333,
            "unit": "ns/op\t    6520 B/op\t      67 allocs/op",
            "extra": "32822 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 36333,
            "unit": "ns/op",
            "extra": "32822 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 6520,
            "unit": "B/op",
            "extra": "32822 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 67,
            "unit": "allocs/op",
            "extra": "32822 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 81740,
            "unit": "ns/op\t    1200 B/op\t      20 allocs/op",
            "extra": "14673 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 81740,
            "unit": "ns/op",
            "extra": "14673 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1200,
            "unit": "B/op",
            "extra": "14673 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "14673 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 82027,
            "unit": "ns/op\t    1232 B/op\t      22 allocs/op",
            "extra": "14617 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 82027,
            "unit": "ns/op",
            "extra": "14617 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "14617 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "14617 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 36683,
            "unit": "ns/op\t    6968 B/op\t      75 allocs/op",
            "extra": "32707 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 36683,
            "unit": "ns/op",
            "extra": "32707 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 6968,
            "unit": "B/op",
            "extra": "32707 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 75,
            "unit": "allocs/op",
            "extra": "32707 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 81484,
            "unit": "ns/op\t     760 B/op\t      13 allocs/op",
            "extra": "14738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 81484,
            "unit": "ns/op",
            "extra": "14738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 760,
            "unit": "B/op",
            "extra": "14738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "14738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 76529,
            "unit": "ns/op\t    1232 B/op\t      18 allocs/op",
            "extra": "15673 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 76529,
            "unit": "ns/op",
            "extra": "15673 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "15673 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "15673 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 145909,
            "unit": "ns/op\t    1200 B/op\t      21 allocs/op",
            "extra": "8128 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 145909,
            "unit": "ns/op",
            "extra": "8128 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1200,
            "unit": "B/op",
            "extra": "8128 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "8128 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 1093,
            "unit": "ns/op\t     344 B/op\t       6 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 1093,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 344,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 40653,
            "unit": "ns/op\t     544 B/op\t      11 allocs/op",
            "extra": "29437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 40653,
            "unit": "ns/op",
            "extra": "29437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 544,
            "unit": "B/op",
            "extra": "29437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "29437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 52.56,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "22711740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 52.56,
            "unit": "ns/op",
            "extra": "22711740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "22711740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "22711740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 144734,
            "unit": "ns/op\t     672 B/op\t      13 allocs/op",
            "extra": "8256 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 144734,
            "unit": "ns/op",
            "extra": "8256 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 672,
            "unit": "B/op",
            "extra": "8256 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "8256 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2984,
            "unit": "ns/op\t    1192 B/op\t      28 allocs/op",
            "extra": "391734 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2984,
            "unit": "ns/op",
            "extra": "391734 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1192,
            "unit": "B/op",
            "extra": "391734 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "391734 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2128,
            "unit": "ns/op\t     776 B/op\t      15 allocs/op",
            "extra": "526365 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2128,
            "unit": "ns/op",
            "extra": "526365 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "526365 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "526365 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 5193,
            "unit": "ns/op\t    2240 B/op\t      51 allocs/op",
            "extra": "224950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 5193,
            "unit": "ns/op",
            "extra": "224950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2240,
            "unit": "B/op",
            "extra": "224950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "224950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 149281,
            "unit": "ns/op\t    1728 B/op\t      35 allocs/op",
            "extra": "7916 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 149281,
            "unit": "ns/op",
            "extra": "7916 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "7916 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "7916 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 3921,
            "unit": "ns/op\t    3192 B/op\t      37 allocs/op",
            "extra": "295243 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 3921,
            "unit": "ns/op",
            "extra": "295243 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 3192,
            "unit": "B/op",
            "extra": "295243 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 37,
            "unit": "allocs/op",
            "extra": "295243 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 3239,
            "unit": "ns/op\t    1240 B/op\t      20 allocs/op",
            "extra": "356236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 3239,
            "unit": "ns/op",
            "extra": "356236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1240,
            "unit": "B/op",
            "extra": "356236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "356236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 6784,
            "unit": "ns/op\t    4864 B/op\t      61 allocs/op",
            "extra": "177236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 6784,
            "unit": "ns/op",
            "extra": "177236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 4864,
            "unit": "B/op",
            "extra": "177236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "177236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 151415,
            "unit": "ns/op\t    2352 B/op\t      40 allocs/op",
            "extra": "7885 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 151415,
            "unit": "ns/op",
            "extra": "7885 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2352,
            "unit": "B/op",
            "extra": "7885 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "7885 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 232545,
            "unit": "ns/op\t    6864 B/op\t      69 allocs/op",
            "extra": "5078 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 232545,
            "unit": "ns/op",
            "extra": "5078 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 6864,
            "unit": "B/op",
            "extra": "5078 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 69,
            "unit": "allocs/op",
            "extra": "5078 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 693616,
            "unit": "ns/op\t    1624 B/op\t      28 allocs/op",
            "extra": "1720 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 693616,
            "unit": "ns/op",
            "extra": "1720 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1624,
            "unit": "B/op",
            "extra": "1720 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "1720 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 695728,
            "unit": "ns/op\t    1656 B/op\t      30 allocs/op",
            "extra": "1717 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 695728,
            "unit": "ns/op",
            "extra": "1717 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1656,
            "unit": "B/op",
            "extra": "1717 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "1717 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 233196,
            "unit": "ns/op\t    7360 B/op\t      77 allocs/op",
            "extra": "4995 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 233196,
            "unit": "ns/op",
            "extra": "4995 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 7360,
            "unit": "B/op",
            "extra": "4995 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 77,
            "unit": "allocs/op",
            "extra": "4995 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 693154,
            "unit": "ns/op\t    1136 B/op\t      21 allocs/op",
            "extra": "1717 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 693154,
            "unit": "ns/op",
            "extra": "1717 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1136,
            "unit": "B/op",
            "extra": "1717 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "1717 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 642779,
            "unit": "ns/op\t    1728 B/op\t      30 allocs/op",
            "extra": "1850 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 642779,
            "unit": "ns/op",
            "extra": "1850 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "1850 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "1850 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 658541,
            "unit": "ns/op\t    1600 B/op\t      22 allocs/op",
            "extra": "1821 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 658541,
            "unit": "ns/op",
            "extra": "1821 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1600,
            "unit": "B/op",
            "extra": "1821 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "1821 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2159,
            "unit": "ns/op\t     488 B/op\t       6 allocs/op",
            "extra": "526975 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2159,
            "unit": "ns/op",
            "extra": "526975 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 488,
            "unit": "B/op",
            "extra": "526975 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "526975 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 207118,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "5772 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 207118,
            "unit": "ns/op",
            "extra": "5772 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "5772 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "5772 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 83.25,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "14556507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 83.25,
            "unit": "ns/op",
            "extra": "14556507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "14556507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "14556507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 657833,
            "unit": "ns/op\t     896 B/op\t      13 allocs/op",
            "extra": "1826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 657833,
            "unit": "ns/op",
            "extra": "1826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "1826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "1826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3972,
            "unit": "ns/op\t    1352 B/op\t      28 allocs/op",
            "extra": "282318 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3972,
            "unit": "ns/op",
            "extra": "282318 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1352,
            "unit": "B/op",
            "extra": "282318 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "282318 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3204,
            "unit": "ns/op\t     936 B/op\t      15 allocs/op",
            "extra": "357916 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3204,
            "unit": "ns/op",
            "extra": "357916 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "357916 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "357916 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 6535,
            "unit": "ns/op\t    2528 B/op\t      51 allocs/op",
            "extra": "177043 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 6535,
            "unit": "ns/op",
            "extra": "177043 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2528,
            "unit": "B/op",
            "extra": "177043 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "177043 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 663366,
            "unit": "ns/op\t    2208 B/op\t      35 allocs/op",
            "extra": "1809 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 663366,
            "unit": "ns/op",
            "extra": "1809 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2208,
            "unit": "B/op",
            "extra": "1809 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "1809 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 5394,
            "unit": "ns/op\t    3928 B/op\t      38 allocs/op",
            "extra": "215719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 5394,
            "unit": "ns/op",
            "extra": "215719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 3928,
            "unit": "B/op",
            "extra": "215719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 38,
            "unit": "allocs/op",
            "extra": "215719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 4458,
            "unit": "ns/op\t    1496 B/op\t      20 allocs/op",
            "extra": "259942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 4458,
            "unit": "ns/op",
            "extra": "259942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1496,
            "unit": "B/op",
            "extra": "259942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "259942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 8030,
            "unit": "ns/op\t    5216 B/op\t      61 allocs/op",
            "extra": "145944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 8030,
            "unit": "ns/op",
            "extra": "145944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 5216,
            "unit": "B/op",
            "extra": "145944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "145944 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 677895,
            "unit": "ns/op\t    2960 B/op\t      40 allocs/op",
            "extra": "1809 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 677895,
            "unit": "ns/op",
            "extra": "1809 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2960,
            "unit": "B/op",
            "extra": "1809 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "1809 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 855546,
            "unit": "ns/op\t    7648 B/op\t      70 allocs/op",
            "extra": "1398 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 855546,
            "unit": "ns/op",
            "extra": "1398 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 7648,
            "unit": "B/op",
            "extra": "1398 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 70,
            "unit": "allocs/op",
            "extra": "1398 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3193464,
            "unit": "ns/op\t    2104 B/op\t      28 allocs/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3193464,
            "unit": "ns/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2104,
            "unit": "B/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3205451,
            "unit": "ns/op\t    2136 B/op\t      30 allocs/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3205451,
            "unit": "ns/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2136,
            "unit": "B/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "375 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 857113,
            "unit": "ns/op\t    8208 B/op\t      78 allocs/op",
            "extra": "1392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 857113,
            "unit": "ns/op",
            "extra": "1392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 8208,
            "unit": "B/op",
            "extra": "1392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 78,
            "unit": "allocs/op",
            "extra": "1392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3189134,
            "unit": "ns/op\t    1568 B/op\t      21 allocs/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3189134,
            "unit": "ns/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1568,
            "unit": "B/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3116204,
            "unit": "ns/op\t    2369 B/op\t      30 allocs/op",
            "extra": "385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3116204,
            "unit": "ns/op",
            "extra": "385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2369,
            "unit": "B/op",
            "extra": "385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "385 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 62434304,
            "unit": "ns/op\t  532282 B/op\t    4940 allocs/op",
            "extra": "25 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 62434304,
            "unit": "ns/op",
            "extra": "25 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 532282,
            "unit": "B/op",
            "extra": "25 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 4940,
            "unit": "allocs/op",
            "extra": "25 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2604,
            "unit": "ns/op\t    1896 B/op\t      33 allocs/op",
            "extra": "436887 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2604,
            "unit": "ns/op",
            "extra": "436887 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1896,
            "unit": "B/op",
            "extra": "436887 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "436887 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1104,
            "unit": "ns/op\t     640 B/op\t       7 allocs/op",
            "extra": "940088 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1104,
            "unit": "ns/op",
            "extra": "940088 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 640,
            "unit": "B/op",
            "extra": "940088 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "940088 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 17011,
            "unit": "ns/op\t   12816 B/op\t     111 allocs/op",
            "extra": "70561 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 17011,
            "unit": "ns/op",
            "extra": "70561 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 12816,
            "unit": "B/op",
            "extra": "70561 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 111,
            "unit": "allocs/op",
            "extra": "70561 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 156716,
            "unit": "ns/op\t   15472 B/op\t     105 allocs/op",
            "extra": "7443 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 156716,
            "unit": "ns/op",
            "extra": "7443 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 15472,
            "unit": "B/op",
            "extra": "7443 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 105,
            "unit": "allocs/op",
            "extra": "7443 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4083,
            "unit": "ns/op\t    4664 B/op\t      43 allocs/op",
            "extra": "274383 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4083,
            "unit": "ns/op",
            "extra": "274383 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 4664,
            "unit": "B/op",
            "extra": "274383 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 43,
            "unit": "allocs/op",
            "extra": "274383 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3175,
            "unit": "ns/op\t    1552 B/op\t      12 allocs/op",
            "extra": "373744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3175,
            "unit": "ns/op",
            "extra": "373744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1552,
            "unit": "B/op",
            "extra": "373744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "373744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 20806,
            "unit": "ns/op\t   19872 B/op\t     119 allocs/op",
            "extra": "57182 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 20806,
            "unit": "ns/op",
            "extra": "57182 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 19872,
            "unit": "B/op",
            "extra": "57182 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "57182 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 162866,
            "unit": "ns/op\t   18528 B/op\t     108 allocs/op",
            "extra": "7104 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 162866,
            "unit": "ns/op",
            "extra": "7104 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 18528,
            "unit": "B/op",
            "extra": "7104 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 108,
            "unit": "allocs/op",
            "extra": "7104 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1118980,
            "unit": "ns/op\t     728 B/op\t       6 allocs/op",
            "extra": "1071 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1118980,
            "unit": "ns/op",
            "extra": "1071 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 728,
            "unit": "B/op",
            "extra": "1071 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1071 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 34032,
            "unit": "ns/op\t    1592 B/op\t      13 allocs/op",
            "extra": "35278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 34032,
            "unit": "ns/op",
            "extra": "35278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1592,
            "unit": "B/op",
            "extra": "35278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "35278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 224256323,
            "unit": "ns/op\t 1418143 B/op\t    8273 allocs/op",
            "extra": "13 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 224256323,
            "unit": "ns/op",
            "extra": "13 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1418143,
            "unit": "B/op",
            "extra": "13 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 8273,
            "unit": "allocs/op",
            "extra": "13 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2778,
            "unit": "ns/op\t    2280 B/op\t      33 allocs/op",
            "extra": "414884 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2778,
            "unit": "ns/op",
            "extra": "414884 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2280,
            "unit": "B/op",
            "extra": "414884 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "414884 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1139,
            "unit": "ns/op\t     768 B/op\t       7 allocs/op",
            "extra": "957339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1139,
            "unit": "ns/op",
            "extra": "957339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 768,
            "unit": "B/op",
            "extra": "957339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "957339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 22045,
            "unit": "ns/op\t   19224 B/op\t     112 allocs/op",
            "extra": "54262 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 22045,
            "unit": "ns/op",
            "extra": "54262 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 19224,
            "unit": "B/op",
            "extra": "54262 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 112,
            "unit": "allocs/op",
            "extra": "54262 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 347036,
            "unit": "ns/op\t   44848 B/op\t     158 allocs/op",
            "extra": "3306 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 347036,
            "unit": "ns/op",
            "extra": "3306 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44848,
            "unit": "B/op",
            "extra": "3306 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 158,
            "unit": "allocs/op",
            "extra": "3306 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4877,
            "unit": "ns/op\t    6232 B/op\t      44 allocs/op",
            "extra": "245888 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4877,
            "unit": "ns/op",
            "extra": "245888 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6232,
            "unit": "B/op",
            "extra": "245888 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "245888 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3729,
            "unit": "ns/op\t    1968 B/op\t      12 allocs/op",
            "extra": "307356 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3729,
            "unit": "ns/op",
            "extra": "307356 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1968,
            "unit": "B/op",
            "extra": "307356 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "307356 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 27916,
            "unit": "ns/op\t   31384 B/op\t     125 allocs/op",
            "extra": "42373 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 27916,
            "unit": "ns/op",
            "extra": "42373 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 31384,
            "unit": "B/op",
            "extra": "42373 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 125,
            "unit": "allocs/op",
            "extra": "42373 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 356623,
            "unit": "ns/op\t   49488 B/op\t     161 allocs/op",
            "extra": "3272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 356623,
            "unit": "ns/op",
            "extra": "3272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 49488,
            "unit": "B/op",
            "extra": "3272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 161,
            "unit": "allocs/op",
            "extra": "3272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3222069,
            "unit": "ns/op\t   28744 B/op\t      57 allocs/op",
            "extra": "372 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3222069,
            "unit": "ns/op",
            "extra": "372 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 28744,
            "unit": "B/op",
            "extra": "372 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "372 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 150249,
            "unit": "ns/op\t   44328 B/op\t      97 allocs/op",
            "extra": "7461 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 150249,
            "unit": "ns/op",
            "extra": "7461 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44328,
            "unit": "B/op",
            "extra": "7461 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 97,
            "unit": "allocs/op",
            "extra": "7461 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 510818298,
            "unit": "ns/op\t 2092333 B/op\t    9669 allocs/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 510818298,
            "unit": "ns/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2092333,
            "unit": "B/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 9669,
            "unit": "allocs/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3056,
            "unit": "ns/op\t    2696 B/op\t      33 allocs/op",
            "extra": "395871 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3056,
            "unit": "ns/op",
            "extra": "395871 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2696,
            "unit": "B/op",
            "extra": "395871 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "395871 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1194,
            "unit": "ns/op\t     896 B/op\t       7 allocs/op",
            "extra": "961315 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1194,
            "unit": "ns/op",
            "extra": "961315 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "961315 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "961315 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 27598,
            "unit": "ns/op\t   25176 B/op\t     112 allocs/op",
            "extra": "43333 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 27598,
            "unit": "ns/op",
            "extra": "43333 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 25176,
            "unit": "B/op",
            "extra": "43333 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 112,
            "unit": "allocs/op",
            "extra": "43333 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 588680,
            "unit": "ns/op\t   62608 B/op\t     164 allocs/op",
            "extra": "2022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 588680,
            "unit": "ns/op",
            "extra": "2022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62608,
            "unit": "B/op",
            "extra": "2022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 164,
            "unit": "allocs/op",
            "extra": "2022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 5295,
            "unit": "ns/op\t    6904 B/op\t      44 allocs/op",
            "extra": "218245 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 5295,
            "unit": "ns/op",
            "extra": "218245 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6904,
            "unit": "B/op",
            "extra": "218245 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "218245 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4396,
            "unit": "ns/op\t    2480 B/op\t      12 allocs/op",
            "extra": "266628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4396,
            "unit": "ns/op",
            "extra": "266628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2480,
            "unit": "B/op",
            "extra": "266628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "266628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 33949,
            "unit": "ns/op\t   38160 B/op\t     127 allocs/op",
            "extra": "35263 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 33949,
            "unit": "ns/op",
            "extra": "35263 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38160,
            "unit": "B/op",
            "extra": "35263 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "35263 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 600938,
            "unit": "ns/op\t   68960 B/op\t     169 allocs/op",
            "extra": "1983 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 600938,
            "unit": "ns/op",
            "extra": "1983 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 68960,
            "unit": "B/op",
            "extra": "1983 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 169,
            "unit": "allocs/op",
            "extra": "1983 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 6770039,
            "unit": "ns/op\t   38232 B/op\t      57 allocs/op",
            "extra": "176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 6770039,
            "unit": "ns/op",
            "extra": "176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38232,
            "unit": "B/op",
            "extra": "176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "176 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 247166,
            "unit": "ns/op\t   62904 B/op\t     105 allocs/op",
            "extra": "4630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 247166,
            "unit": "ns/op",
            "extra": "4630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62904,
            "unit": "B/op",
            "extra": "4630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 105,
            "unit": "allocs/op",
            "extra": "4630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 35006,
            "unit": "ns/op\t     160 B/op\t       5 allocs/op",
            "extra": "34209 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 35006,
            "unit": "ns/op",
            "extra": "34209 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 160,
            "unit": "B/op",
            "extra": "34209 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "34209 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 35.37,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "33776662 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 35.37,
            "unit": "ns/op",
            "extra": "33776662 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "33776662 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "33776662 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 10566,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "113739 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 10566,
            "unit": "ns/op",
            "extra": "113739 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "113739 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "113739 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 25.82,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "46218711 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 25.82,
            "unit": "ns/op",
            "extra": "46218711 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "46218711 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "46218711 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 49.97,
            "unit": "ns/op\t      40 B/op\t       2 allocs/op",
            "extra": "23771604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 49.97,
            "unit": "ns/op",
            "extra": "23771604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 40,
            "unit": "B/op",
            "extra": "23771604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "23771604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1794,
            "unit": "ns/op\t     912 B/op\t      23 allocs/op",
            "extra": "632508 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1794,
            "unit": "ns/op",
            "extra": "632508 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 912,
            "unit": "B/op",
            "extra": "632508 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "632508 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1164,
            "unit": "ns/op\t     352 B/op\t       6 allocs/op",
            "extra": "962490 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1164,
            "unit": "ns/op",
            "extra": "962490 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "962490 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "962490 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 38562,
            "unit": "ns/op\t    1944 B/op\t      47 allocs/op",
            "extra": "31050 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 38562,
            "unit": "ns/op",
            "extra": "31050 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1944,
            "unit": "B/op",
            "extra": "31050 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 47,
            "unit": "allocs/op",
            "extra": "31050 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1959,
            "unit": "ns/op\t     576 B/op\t      13 allocs/op",
            "extra": "583765 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1959,
            "unit": "ns/op",
            "extra": "583765 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 576,
            "unit": "B/op",
            "extra": "583765 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "583765 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 2885,
            "unit": "ns/op\t    2864 B/op\t      32 allocs/op",
            "extra": "408826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 2885,
            "unit": "ns/op",
            "extra": "408826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 2864,
            "unit": "B/op",
            "extra": "408826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "408826 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 2073,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "548108 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 2073,
            "unit": "ns/op",
            "extra": "548108 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "548108 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "548108 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 40444,
            "unit": "ns/op\t    3976 B/op\t      56 allocs/op",
            "extra": "30157 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 40444,
            "unit": "ns/op",
            "extra": "30157 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 3976,
            "unit": "B/op",
            "extra": "30157 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 56,
            "unit": "allocs/op",
            "extra": "30157 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 3197,
            "unit": "ns/op\t    1072 B/op\t      18 allocs/op",
            "extra": "365575 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 3197,
            "unit": "ns/op",
            "extra": "365575 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1072,
            "unit": "B/op",
            "extra": "365575 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "365575 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 39460,
            "unit": "ns/op\t    1792 B/op\t      33 allocs/op",
            "extra": "30280 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 39460,
            "unit": "ns/op",
            "extra": "30280 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1792,
            "unit": "B/op",
            "extra": "30280 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "30280 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 148163,
            "unit": "ns/op\t     784 B/op\t      16 allocs/op",
            "extra": "8317 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 148163,
            "unit": "ns/op",
            "extra": "8317 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 784,
            "unit": "B/op",
            "extra": "8317 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 16,
            "unit": "allocs/op",
            "extra": "8317 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 150626,
            "unit": "ns/op\t     816 B/op\t      18 allocs/op",
            "extra": "8292 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 150626,
            "unit": "ns/op",
            "extra": "8292 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 816,
            "unit": "B/op",
            "extra": "8292 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "8292 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 39432,
            "unit": "ns/op\t    1808 B/op\t      33 allocs/op",
            "extra": "30382 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 39432,
            "unit": "ns/op",
            "extra": "30382 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1808,
            "unit": "B/op",
            "extra": "30382 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "30382 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 154819,
            "unit": "ns/op\t     848 B/op\t      17 allocs/op",
            "extra": "8043 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 154819,
            "unit": "ns/op",
            "extra": "8043 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 848,
            "unit": "B/op",
            "extra": "8043 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "8043 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 132503,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "8769 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 132503,
            "unit": "ns/op",
            "extra": "8769 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "8769 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8769 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 52060,
            "unit": "ns/op\t     240 B/op\t       7 allocs/op",
            "extra": "22988 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 52060,
            "unit": "ns/op",
            "extra": "22988 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "22988 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "22988 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 47.43,
            "unit": "ns/op\t     144 B/op\t       1 allocs/op",
            "extra": "26127512 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 47.43,
            "unit": "ns/op",
            "extra": "26127512 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 144,
            "unit": "B/op",
            "extra": "26127512 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "26127512 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 62.84,
            "unit": "ns/op\t     104 B/op\t       3 allocs/op",
            "extra": "16448150 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 62.84,
            "unit": "ns/op",
            "extra": "16448150 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 104,
            "unit": "B/op",
            "extra": "16448150 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "16448150 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 27.54,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "41793272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 27.54,
            "unit": "ns/op",
            "extra": "41793272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "41793272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "41793272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 51961,
            "unit": "ns/op\t     200 B/op\t       5 allocs/op",
            "extra": "23103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 51961,
            "unit": "ns/op",
            "extra": "23103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 200,
            "unit": "B/op",
            "extra": "23103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "23103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1356,
            "unit": "ns/op\t     776 B/op\t      17 allocs/op",
            "extra": "770103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1356,
            "unit": "ns/op",
            "extra": "770103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "770103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "770103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 867.6,
            "unit": "ns/op\t     320 B/op\t       6 allocs/op",
            "extra": "1381640 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 867.6,
            "unit": "ns/op",
            "extra": "1381640 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 320,
            "unit": "B/op",
            "extra": "1381640 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1381640 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1780,
            "unit": "ns/op\t     960 B/op\t      24 allocs/op",
            "extra": "617900 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1780,
            "unit": "ns/op",
            "extra": "617900 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 960,
            "unit": "B/op",
            "extra": "617900 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 24,
            "unit": "allocs/op",
            "extra": "617900 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 53991,
            "unit": "ns/op\t     512 B/op\t      12 allocs/op",
            "extra": "22472 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 53991,
            "unit": "ns/op",
            "extra": "22472 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 512,
            "unit": "B/op",
            "extra": "22472 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "22472 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 2145,
            "unit": "ns/op\t    2424 B/op\t      25 allocs/op",
            "extra": "524124 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 2145,
            "unit": "ns/op",
            "extra": "524124 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2424,
            "unit": "B/op",
            "extra": "524124 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "524124 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1564,
            "unit": "ns/op\t     608 B/op\t      11 allocs/op",
            "extra": "723331 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1564,
            "unit": "ns/op",
            "extra": "723331 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 608,
            "unit": "B/op",
            "extra": "723331 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "723331 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 2656,
            "unit": "ns/op\t    2624 B/op\t      32 allocs/op",
            "extra": "422444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 2656,
            "unit": "ns/op",
            "extra": "422444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2624,
            "unit": "B/op",
            "extra": "422444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "422444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 54034,
            "unit": "ns/op\t     800 B/op\t      17 allocs/op",
            "extra": "22219 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 54034,
            "unit": "ns/op",
            "extra": "22219 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 800,
            "unit": "B/op",
            "extra": "22219 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "22219 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 51726,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "23185 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 51726,
            "unit": "ns/op",
            "extra": "23185 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "23185 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "23185 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "batolettre@gmail.com",
            "name": "Michael Muré",
            "username": "MichaelMure"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a0db9d8fbb94ace364d11b9114fa64c06882b938",
          "message": "Merge pull request #4 from ucan-wg/verification-method-revocation\n\nadd ingress support for Expired/Revoked + WithTime when verifying",
          "timestamp": "2026-12-20T18:43:58+01:00",
          "tree_id": "e9fcae4101dbbe8a73d35493b80103d1036020c9",
          "url": "https://github.com/ucan-wg/go-did-it/commit/a0db9d8fbb94ace364d11b9114fa64c06882b938"
        },
        "date": 1797788903789,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it)",
            "value": 65.62,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "18618248 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 65.62,
            "unit": "ns/op",
            "extra": "18618248 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "18618248 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "18618248 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it)",
            "value": 171.6,
            "unit": "ns/op\t     208 B/op\t       3 allocs/op",
            "extra": "7108250 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 171.6,
            "unit": "ns/op",
            "extra": "7108250 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 208,
            "unit": "B/op",
            "extra": "7108250 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "7108250 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 11576,
            "unit": "ns/op\t      96 B/op\t       2 allocs/op",
            "extra": "100395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 11576,
            "unit": "ns/op",
            "extra": "100395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 96,
            "unit": "B/op",
            "extra": "100395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "100395 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 9.326,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "131666497 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 9.326,
            "unit": "ns/op",
            "extra": "131666497 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "131666497 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "131666497 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 14.85,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "74211553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 14.85,
            "unit": "ns/op",
            "extra": "74211553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "74211553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "74211553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 12.85,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "87278287 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 12.85,
            "unit": "ns/op",
            "extra": "87278287 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "87278287 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "87278287 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 17.21,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "66605904 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 17.21,
            "unit": "ns/op",
            "extra": "66605904 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "66605904 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "66605904 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 663.2,
            "unit": "ns/op\t     656 B/op\t      17 allocs/op",
            "extra": "1736128 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 663.2,
            "unit": "ns/op",
            "extra": "1736128 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 656,
            "unit": "B/op",
            "extra": "1736128 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "1736128 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 395.3,
            "unit": "ns/op\t     240 B/op\t       4 allocs/op",
            "extra": "2981793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 395.3,
            "unit": "ns/op",
            "extra": "2981793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "2981793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 4,
            "unit": "allocs/op",
            "extra": "2981793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 904.3,
            "unit": "ns/op\t     936 B/op\t      25 allocs/op",
            "extra": "1367353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 904.3,
            "unit": "ns/op",
            "extra": "1367353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "1367353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "1367353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 12168,
            "unit": "ns/op\t     400 B/op\t       9 allocs/op",
            "extra": "98818 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 12168,
            "unit": "ns/op",
            "extra": "98818 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "98818 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "98818 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1126,
            "unit": "ns/op\t    2304 B/op\t      25 allocs/op",
            "extra": "944007 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1126,
            "unit": "ns/op",
            "extra": "944007 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2304,
            "unit": "B/op",
            "extra": "944007 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "944007 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 794.1,
            "unit": "ns/op\t     528 B/op\t       9 allocs/op",
            "extra": "1514586 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 794.1,
            "unit": "ns/op",
            "extra": "1514586 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 528,
            "unit": "B/op",
            "extra": "1514586 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "1514586 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1407,
            "unit": "ns/op\t    2600 B/op\t      33 allocs/op",
            "extra": "813631 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1407,
            "unit": "ns/op",
            "extra": "813631 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2600,
            "unit": "B/op",
            "extra": "813631 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "813631 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 12638,
            "unit": "ns/op\t     688 B/op\t      14 allocs/op",
            "extra": "91468 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 12638,
            "unit": "ns/op",
            "extra": "91468 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 688,
            "unit": "B/op",
            "extra": "91468 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "91468 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 13841,
            "unit": "ns/op\t     152 B/op\t       3 allocs/op",
            "extra": "85402 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 13841,
            "unit": "ns/op",
            "extra": "85402 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 152,
            "unit": "B/op",
            "extra": "85402 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "85402 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 33499,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "35926 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 33499,
            "unit": "ns/op",
            "extra": "35926 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "35926 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "35926 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 35613,
            "unit": "ns/op\t     120 B/op\t       4 allocs/op",
            "extra": "35628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 35613,
            "unit": "ns/op",
            "extra": "35628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 120,
            "unit": "B/op",
            "extra": "35628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 4,
            "unit": "allocs/op",
            "extra": "35628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 14296,
            "unit": "ns/op\t     272 B/op\t       6 allocs/op",
            "extra": "83574 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 14296,
            "unit": "ns/op",
            "extra": "83574 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 272,
            "unit": "B/op",
            "extra": "83574 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "83574 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 33660,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "34970 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 33660,
            "unit": "ns/op",
            "extra": "34970 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "34970 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "34970 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 8459,
            "unit": "ns/op\t    1000 B/op\t      18 allocs/op",
            "extra": "141265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 8459,
            "unit": "ns/op",
            "extra": "141265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1000,
            "unit": "B/op",
            "extra": "141265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "141265 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 156.8,
            "unit": "ns/op\t     224 B/op\t       3 allocs/op",
            "extra": "6424416 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 156.8,
            "unit": "ns/op",
            "extra": "6424416 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 224,
            "unit": "B/op",
            "extra": "6424416 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "6424416 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 4495,
            "unit": "ns/op\t     408 B/op\t       8 allocs/op",
            "extra": "258462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 4495,
            "unit": "ns/op",
            "extra": "258462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 408,
            "unit": "B/op",
            "extra": "258462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "258462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 18.78,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "59711470 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 18.78,
            "unit": "ns/op",
            "extra": "59711470 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "59711470 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "59711470 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 8096,
            "unit": "ns/op\t     520 B/op\t      10 allocs/op",
            "extra": "149210 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 8096,
            "unit": "ns/op",
            "extra": "149210 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 520,
            "unit": "B/op",
            "extra": "149210 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "149210 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1115,
            "unit": "ns/op\t    1064 B/op\t      25 allocs/op",
            "extra": "995695 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1115,
            "unit": "ns/op",
            "extra": "995695 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1064,
            "unit": "B/op",
            "extra": "995695 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "995695 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 747,
            "unit": "ns/op\t     704 B/op\t      12 allocs/op",
            "extra": "1645884 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 747,
            "unit": "ns/op",
            "extra": "1645884 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 704,
            "unit": "B/op",
            "extra": "1645884 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "1645884 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 2324,
            "unit": "ns/op\t    2016 B/op\t      48 allocs/op",
            "extra": "494788 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 2324,
            "unit": "ns/op",
            "extra": "494788 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 2016,
            "unit": "B/op",
            "extra": "494788 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 48,
            "unit": "allocs/op",
            "extra": "494788 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 9765,
            "unit": "ns/op\t    1440 B/op\t      29 allocs/op",
            "extra": "124441 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 9765,
            "unit": "ns/op",
            "extra": "124441 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1440,
            "unit": "B/op",
            "extra": "124441 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "124441 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1690,
            "unit": "ns/op\t    3032 B/op\t      34 allocs/op",
            "extra": "650166 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1690,
            "unit": "ns/op",
            "extra": "650166 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 3032,
            "unit": "B/op",
            "extra": "650166 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "650166 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1301,
            "unit": "ns/op\t    1104 B/op\t      17 allocs/op",
            "extra": "847374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1301,
            "unit": "ns/op",
            "extra": "847374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1104,
            "unit": "B/op",
            "extra": "847374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "847374 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 2967,
            "unit": "ns/op\t    4064 B/op\t      57 allocs/op",
            "extra": "399634 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 2967,
            "unit": "ns/op",
            "extra": "399634 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 4064,
            "unit": "B/op",
            "extra": "399634 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "399634 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 10470,
            "unit": "ns/op\t    1952 B/op\t      34 allocs/op",
            "extra": "115761 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 10470,
            "unit": "ns/op",
            "extra": "115761 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1952,
            "unit": "B/op",
            "extra": "115761 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "115761 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 20752,
            "unit": "ns/op\t    6552 B/op\t      67 allocs/op",
            "extra": "59011 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 20752,
            "unit": "ns/op",
            "extra": "59011 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 6552,
            "unit": "B/op",
            "extra": "59011 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 67,
            "unit": "allocs/op",
            "extra": "59011 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 45806,
            "unit": "ns/op\t    1232 B/op\t      20 allocs/op",
            "extra": "26691 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 45806,
            "unit": "ns/op",
            "extra": "26691 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "26691 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "26691 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 45482,
            "unit": "ns/op\t    1264 B/op\t      22 allocs/op",
            "extra": "26607 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 45482,
            "unit": "ns/op",
            "extra": "26607 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1264,
            "unit": "B/op",
            "extra": "26607 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "26607 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 21035,
            "unit": "ns/op\t    7000 B/op\t      75 allocs/op",
            "extra": "56184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 21035,
            "unit": "ns/op",
            "extra": "56184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 7000,
            "unit": "B/op",
            "extra": "56184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 75,
            "unit": "allocs/op",
            "extra": "56184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 45150,
            "unit": "ns/op\t     792 B/op\t      13 allocs/op",
            "extra": "26844 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 45150,
            "unit": "ns/op",
            "extra": "26844 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 792,
            "unit": "B/op",
            "extra": "26844 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "26844 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 41537,
            "unit": "ns/op\t    1232 B/op\t      18 allocs/op",
            "extra": "28740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 41537,
            "unit": "ns/op",
            "extra": "28740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "28740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "28740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 86658,
            "unit": "ns/op\t    1200 B/op\t      21 allocs/op",
            "extra": "14090 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 86658,
            "unit": "ns/op",
            "extra": "14090 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1200,
            "unit": "B/op",
            "extra": "14090 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "14090 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 619.1,
            "unit": "ns/op\t     344 B/op\t       6 allocs/op",
            "extra": "1953206 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 619.1,
            "unit": "ns/op",
            "extra": "1953206 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 344,
            "unit": "B/op",
            "extra": "1953206 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1953206 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 24664,
            "unit": "ns/op\t     544 B/op\t      11 allocs/op",
            "extra": "48674 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 24664,
            "unit": "ns/op",
            "extra": "48674 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 544,
            "unit": "B/op",
            "extra": "48674 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "48674 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 27,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "44795881 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 27,
            "unit": "ns/op",
            "extra": "44795881 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "44795881 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "44795881 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 86313,
            "unit": "ns/op\t     672 B/op\t      13 allocs/op",
            "extra": "14023 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 86313,
            "unit": "ns/op",
            "extra": "14023 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 672,
            "unit": "B/op",
            "extra": "14023 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "14023 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 1677,
            "unit": "ns/op\t    1192 B/op\t      28 allocs/op",
            "extra": "715808 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 1677,
            "unit": "ns/op",
            "extra": "715808 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1192,
            "unit": "B/op",
            "extra": "715808 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "715808 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 1228,
            "unit": "ns/op\t     776 B/op\t      15 allocs/op",
            "extra": "894870 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 1228,
            "unit": "ns/op",
            "extra": "894870 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "894870 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "894870 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2964,
            "unit": "ns/op\t    2240 B/op\t      51 allocs/op",
            "extra": "402260 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2964,
            "unit": "ns/op",
            "extra": "402260 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2240,
            "unit": "B/op",
            "extra": "402260 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "402260 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 87273,
            "unit": "ns/op\t    1728 B/op\t      35 allocs/op",
            "extra": "13380 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 87273,
            "unit": "ns/op",
            "extra": "13380 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "13380 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "13380 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2286,
            "unit": "ns/op\t    3192 B/op\t      37 allocs/op",
            "extra": "528615 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2286,
            "unit": "ns/op",
            "extra": "528615 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 3192,
            "unit": "B/op",
            "extra": "528615 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 37,
            "unit": "allocs/op",
            "extra": "528615 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 1915,
            "unit": "ns/op\t    1240 B/op\t      20 allocs/op",
            "extra": "581793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 1915,
            "unit": "ns/op",
            "extra": "581793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1240,
            "unit": "B/op",
            "extra": "581793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "581793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 3784,
            "unit": "ns/op\t    4864 B/op\t      61 allocs/op",
            "extra": "327830 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 3784,
            "unit": "ns/op",
            "extra": "327830 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 4864,
            "unit": "B/op",
            "extra": "327830 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "327830 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 89542,
            "unit": "ns/op\t    2352 B/op\t      40 allocs/op",
            "extra": "13803 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 89542,
            "unit": "ns/op",
            "extra": "13803 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2352,
            "unit": "B/op",
            "extra": "13803 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "13803 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 132710,
            "unit": "ns/op\t    6896 B/op\t      69 allocs/op",
            "extra": "8812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 132710,
            "unit": "ns/op",
            "extra": "8812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 6896,
            "unit": "B/op",
            "extra": "8812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 69,
            "unit": "allocs/op",
            "extra": "8812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 399221,
            "unit": "ns/op\t    1656 B/op\t      28 allocs/op",
            "extra": "2973 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 399221,
            "unit": "ns/op",
            "extra": "2973 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1656,
            "unit": "B/op",
            "extra": "2973 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "2973 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 396907,
            "unit": "ns/op\t    1688 B/op\t      30 allocs/op",
            "extra": "2950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 396907,
            "unit": "ns/op",
            "extra": "2950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1688,
            "unit": "B/op",
            "extra": "2950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "2950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 134020,
            "unit": "ns/op\t    7391 B/op\t      77 allocs/op",
            "extra": "9031 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 134020,
            "unit": "ns/op",
            "extra": "9031 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 7391,
            "unit": "B/op",
            "extra": "9031 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 77,
            "unit": "allocs/op",
            "extra": "9031 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 403336,
            "unit": "ns/op\t    1168 B/op\t      21 allocs/op",
            "extra": "3038 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 403336,
            "unit": "ns/op",
            "extra": "3038 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1168,
            "unit": "B/op",
            "extra": "3038 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "3038 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 376242,
            "unit": "ns/op\t    1728 B/op\t      30 allocs/op",
            "extra": "3189 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 376242,
            "unit": "ns/op",
            "extra": "3189 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "3189 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "3189 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 218921,
            "unit": "ns/op\t    1600 B/op\t      22 allocs/op",
            "extra": "5376 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 218921,
            "unit": "ns/op",
            "extra": "5376 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1600,
            "unit": "B/op",
            "extra": "5376 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "5376 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1145,
            "unit": "ns/op\t     488 B/op\t       6 allocs/op",
            "extra": "991569 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1145,
            "unit": "ns/op",
            "extra": "991569 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 488,
            "unit": "B/op",
            "extra": "991569 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "991569 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 65994,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "17896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 65994,
            "unit": "ns/op",
            "extra": "17896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "17896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "17896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 40.59,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "30353815 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 40.59,
            "unit": "ns/op",
            "extra": "30353815 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "30353815 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "30353815 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 224941,
            "unit": "ns/op\t     896 B/op\t      13 allocs/op",
            "extra": "5245 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 224941,
            "unit": "ns/op",
            "extra": "5245 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "5245 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "5245 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2339,
            "unit": "ns/op\t    1352 B/op\t      28 allocs/op",
            "extra": "504910 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2339,
            "unit": "ns/op",
            "extra": "504910 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1352,
            "unit": "B/op",
            "extra": "504910 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "504910 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1782,
            "unit": "ns/op\t     936 B/op\t      15 allocs/op",
            "extra": "626863 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1782,
            "unit": "ns/op",
            "extra": "626863 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "626863 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "626863 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3510,
            "unit": "ns/op\t    2528 B/op\t      51 allocs/op",
            "extra": "329620 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3510,
            "unit": "ns/op",
            "extra": "329620 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2528,
            "unit": "B/op",
            "extra": "329620 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "329620 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 223879,
            "unit": "ns/op\t    2208 B/op\t      35 allocs/op",
            "extra": "5438 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 223879,
            "unit": "ns/op",
            "extra": "5438 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2208,
            "unit": "B/op",
            "extra": "5438 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "5438 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2895,
            "unit": "ns/op\t    3928 B/op\t      38 allocs/op",
            "extra": "392637 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2895,
            "unit": "ns/op",
            "extra": "392637 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 3928,
            "unit": "B/op",
            "extra": "392637 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 38,
            "unit": "allocs/op",
            "extra": "392637 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2629,
            "unit": "ns/op\t    1496 B/op\t      20 allocs/op",
            "extra": "450738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2629,
            "unit": "ns/op",
            "extra": "450738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1496,
            "unit": "B/op",
            "extra": "450738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "450738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 4321,
            "unit": "ns/op\t    5216 B/op\t      61 allocs/op",
            "extra": "266750 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 4321,
            "unit": "ns/op",
            "extra": "266750 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 5216,
            "unit": "B/op",
            "extra": "266750 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "266750 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 239663,
            "unit": "ns/op\t    2960 B/op\t      40 allocs/op",
            "extra": "5444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 239663,
            "unit": "ns/op",
            "extra": "5444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2960,
            "unit": "B/op",
            "extra": "5444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "5444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 342917,
            "unit": "ns/op\t    7680 B/op\t      70 allocs/op",
            "extra": "3464 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 342917,
            "unit": "ns/op",
            "extra": "3464 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 7680,
            "unit": "B/op",
            "extra": "3464 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 70,
            "unit": "allocs/op",
            "extra": "3464 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1288889,
            "unit": "ns/op\t    2136 B/op\t      28 allocs/op",
            "extra": "933 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1288889,
            "unit": "ns/op",
            "extra": "933 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2136,
            "unit": "B/op",
            "extra": "933 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "933 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1309405,
            "unit": "ns/op\t    2168 B/op\t      30 allocs/op",
            "extra": "927 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1309405,
            "unit": "ns/op",
            "extra": "927 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2168,
            "unit": "B/op",
            "extra": "927 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "927 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 336530,
            "unit": "ns/op\t    8240 B/op\t      78 allocs/op",
            "extra": "3627 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 336530,
            "unit": "ns/op",
            "extra": "3627 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 8240,
            "unit": "B/op",
            "extra": "3627 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 78,
            "unit": "allocs/op",
            "extra": "3627 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1336337,
            "unit": "ns/op\t    1600 B/op\t      21 allocs/op",
            "extra": "897 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1336337,
            "unit": "ns/op",
            "extra": "897 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1600,
            "unit": "B/op",
            "extra": "897 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "897 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1228476,
            "unit": "ns/op\t    2368 B/op\t      30 allocs/op",
            "extra": "949 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1228476,
            "unit": "ns/op",
            "extra": "949 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2368,
            "unit": "B/op",
            "extra": "949 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "949 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 35688643,
            "unit": "ns/op\t  519531 B/op\t    4821 allocs/op",
            "extra": "56 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 35688643,
            "unit": "ns/op",
            "extra": "56 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 519531,
            "unit": "B/op",
            "extra": "56 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 4821,
            "unit": "allocs/op",
            "extra": "56 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1427,
            "unit": "ns/op\t    1896 B/op\t      33 allocs/op",
            "extra": "798445 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1427,
            "unit": "ns/op",
            "extra": "798445 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1896,
            "unit": "B/op",
            "extra": "798445 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "798445 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 589.2,
            "unit": "ns/op\t     640 B/op\t       7 allocs/op",
            "extra": "2052133 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 589.2,
            "unit": "ns/op",
            "extra": "2052133 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 640,
            "unit": "B/op",
            "extra": "2052133 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2052133 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 8610,
            "unit": "ns/op\t   12816 B/op\t     111 allocs/op",
            "extra": "137398 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 8610,
            "unit": "ns/op",
            "extra": "137398 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 12816,
            "unit": "B/op",
            "extra": "137398 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 111,
            "unit": "allocs/op",
            "extra": "137398 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 94058,
            "unit": "ns/op\t   15344 B/op\t     103 allocs/op",
            "extra": "12188 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 94058,
            "unit": "ns/op",
            "extra": "12188 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 15344,
            "unit": "B/op",
            "extra": "12188 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "12188 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2262,
            "unit": "ns/op\t    4664 B/op\t      43 allocs/op",
            "extra": "486668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2262,
            "unit": "ns/op",
            "extra": "486668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 4664,
            "unit": "B/op",
            "extra": "486668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 43,
            "unit": "allocs/op",
            "extra": "486668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1923,
            "unit": "ns/op\t    1552 B/op\t      12 allocs/op",
            "extra": "609597 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1923,
            "unit": "ns/op",
            "extra": "609597 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1552,
            "unit": "B/op",
            "extra": "609597 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "609597 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 10867,
            "unit": "ns/op\t   19984 B/op\t     123 allocs/op",
            "extra": "108585 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 10867,
            "unit": "ns/op",
            "extra": "108585 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 19984,
            "unit": "B/op",
            "extra": "108585 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 123,
            "unit": "allocs/op",
            "extra": "108585 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 97115,
            "unit": "ns/op\t   18512 B/op\t     108 allocs/op",
            "extra": "12334 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 97115,
            "unit": "ns/op",
            "extra": "12334 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 18512,
            "unit": "B/op",
            "extra": "12334 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 108,
            "unit": "allocs/op",
            "extra": "12334 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 670266,
            "unit": "ns/op\t     760 B/op\t       6 allocs/op",
            "extra": "1836 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 670266,
            "unit": "ns/op",
            "extra": "1836 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 760,
            "unit": "B/op",
            "extra": "1836 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1836 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 22572,
            "unit": "ns/op\t    1624 B/op\t      13 allocs/op",
            "extra": "54910 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 22572,
            "unit": "ns/op",
            "extra": "54910 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1624,
            "unit": "B/op",
            "extra": "54910 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "54910 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 282010860,
            "unit": "ns/op\t 2187706 B/op\t   14848 allocs/op",
            "extra": "6 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 282010860,
            "unit": "ns/op",
            "extra": "6 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2187706,
            "unit": "B/op",
            "extra": "6 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 14848,
            "unit": "allocs/op",
            "extra": "6 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 0.0000016,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 0.0000016,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1559,
            "unit": "ns/op\t    2280 B/op\t      33 allocs/op",
            "extra": "738973 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1559,
            "unit": "ns/op",
            "extra": "738973 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2280,
            "unit": "B/op",
            "extra": "738973 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "738973 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 612.1,
            "unit": "ns/op\t     768 B/op\t       7 allocs/op",
            "extra": "1905726 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 612.1,
            "unit": "ns/op",
            "extra": "1905726 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 768,
            "unit": "B/op",
            "extra": "1905726 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1905726 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 11250,
            "unit": "ns/op\t   19280 B/op\t     114 allocs/op",
            "extra": "103450 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 11250,
            "unit": "ns/op",
            "extra": "103450 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 19280,
            "unit": "B/op",
            "extra": "103450 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 114,
            "unit": "allocs/op",
            "extra": "103450 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 212191,
            "unit": "ns/op\t   44832 B/op\t     158 allocs/op",
            "extra": "5442 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 212191,
            "unit": "ns/op",
            "extra": "5442 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44832,
            "unit": "B/op",
            "extra": "5442 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 158,
            "unit": "allocs/op",
            "extra": "5442 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2714,
            "unit": "ns/op\t    6232 B/op\t      44 allocs/op",
            "extra": "424592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2714,
            "unit": "ns/op",
            "extra": "424592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6232,
            "unit": "B/op",
            "extra": "424592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "424592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2261,
            "unit": "ns/op\t    1968 B/op\t      12 allocs/op",
            "extra": "523947 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2261,
            "unit": "ns/op",
            "extra": "523947 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1968,
            "unit": "B/op",
            "extra": "523947 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "523947 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 14856,
            "unit": "ns/op\t   31440 B/op\t     127 allocs/op",
            "extra": "83058 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 14856,
            "unit": "ns/op",
            "extra": "83058 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 31440,
            "unit": "B/op",
            "extra": "83058 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "83058 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 215619,
            "unit": "ns/op\t   49680 B/op\t     163 allocs/op",
            "extra": "5391 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 215619,
            "unit": "ns/op",
            "extra": "5391 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 49680,
            "unit": "B/op",
            "extra": "5391 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 163,
            "unit": "allocs/op",
            "extra": "5391 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1984976,
            "unit": "ns/op\t   28776 B/op\t      57 allocs/op",
            "extra": "604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1984976,
            "unit": "ns/op",
            "extra": "604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 28776,
            "unit": "B/op",
            "extra": "604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 95100,
            "unit": "ns/op\t   44360 B/op\t      97 allocs/op",
            "extra": "12571 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 95100,
            "unit": "ns/op",
            "extra": "12571 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44360,
            "unit": "B/op",
            "extra": "12571 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 97,
            "unit": "allocs/op",
            "extra": "12571 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1016068711,
            "unit": "ns/op\t 4056952 B/op\t   25173 allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1016068711,
            "unit": "ns/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 4056952,
            "unit": "B/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 25173,
            "unit": "allocs/op",
            "extra": "1 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1624,
            "unit": "ns/op\t    2696 B/op\t      33 allocs/op",
            "extra": "743570 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1624,
            "unit": "ns/op",
            "extra": "743570 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2696,
            "unit": "B/op",
            "extra": "743570 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "743570 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 640.7,
            "unit": "ns/op\t     896 B/op\t       7 allocs/op",
            "extra": "1925373 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 640.7,
            "unit": "ns/op",
            "extra": "1925373 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "1925373 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1925373 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 13848,
            "unit": "ns/op\t   25232 B/op\t     114 allocs/op",
            "extra": "87955 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 13848,
            "unit": "ns/op",
            "extra": "87955 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 25232,
            "unit": "B/op",
            "extra": "87955 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 114,
            "unit": "allocs/op",
            "extra": "87955 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 365490,
            "unit": "ns/op\t   62672 B/op\t     164 allocs/op",
            "extra": "3301 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 365490,
            "unit": "ns/op",
            "extra": "3301 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62672,
            "unit": "B/op",
            "extra": "3301 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 164,
            "unit": "allocs/op",
            "extra": "3301 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2819,
            "unit": "ns/op\t    6904 B/op\t      44 allocs/op",
            "extra": "400587 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2819,
            "unit": "ns/op",
            "extra": "400587 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6904,
            "unit": "B/op",
            "extra": "400587 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "400587 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2621,
            "unit": "ns/op\t    2480 B/op\t      12 allocs/op",
            "extra": "425224 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2621,
            "unit": "ns/op",
            "extra": "425224 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2480,
            "unit": "B/op",
            "extra": "425224 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "425224 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 18451,
            "unit": "ns/op\t   38104 B/op\t     125 allocs/op",
            "extra": "59412 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 18451,
            "unit": "ns/op",
            "extra": "59412 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38104,
            "unit": "B/op",
            "extra": "59412 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 125,
            "unit": "allocs/op",
            "extra": "59412 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 366060,
            "unit": "ns/op\t   69136 B/op\t     171 allocs/op",
            "extra": "3272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 366060,
            "unit": "ns/op",
            "extra": "3272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 69136,
            "unit": "B/op",
            "extra": "3272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 171,
            "unit": "allocs/op",
            "extra": "3272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4343584,
            "unit": "ns/op\t   38264 B/op\t      57 allocs/op",
            "extra": "278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4343584,
            "unit": "ns/op",
            "extra": "278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38264,
            "unit": "B/op",
            "extra": "278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "278 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 167689,
            "unit": "ns/op\t   62936 B/op\t     105 allocs/op",
            "extra": "6789 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 167689,
            "unit": "ns/op",
            "extra": "6789 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62936,
            "unit": "B/op",
            "extra": "6789 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 105,
            "unit": "allocs/op",
            "extra": "6789 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 21027,
            "unit": "ns/op\t     160 B/op\t       5 allocs/op",
            "extra": "58040 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 21027,
            "unit": "ns/op",
            "extra": "58040 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 160,
            "unit": "B/op",
            "extra": "58040 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "58040 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 18.67,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "65598969 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 18.67,
            "unit": "ns/op",
            "extra": "65598969 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "65598969 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "65598969 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 6873,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "179812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 6873,
            "unit": "ns/op",
            "extra": "179812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "179812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "179812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 14.98,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "80881611 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 14.98,
            "unit": "ns/op",
            "extra": "80881611 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "80881611 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "80881611 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 23.74,
            "unit": "ns/op\t      40 B/op\t       2 allocs/op",
            "extra": "48493118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 23.74,
            "unit": "ns/op",
            "extra": "48493118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 40,
            "unit": "B/op",
            "extra": "48493118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "48493118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 888.7,
            "unit": "ns/op\t     912 B/op\t      23 allocs/op",
            "extra": "1332186 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 888.7,
            "unit": "ns/op",
            "extra": "1332186 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 912,
            "unit": "B/op",
            "extra": "1332186 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "1332186 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 597.8,
            "unit": "ns/op\t     352 B/op\t       6 allocs/op",
            "extra": "1989595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 597.8,
            "unit": "ns/op",
            "extra": "1989595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "1989595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1989595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 23225,
            "unit": "ns/op\t    1944 B/op\t      47 allocs/op",
            "extra": "51459 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 23225,
            "unit": "ns/op",
            "extra": "51459 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1944,
            "unit": "B/op",
            "extra": "51459 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 47,
            "unit": "allocs/op",
            "extra": "51459 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1016,
            "unit": "ns/op\t     576 B/op\t      13 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1016,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 576,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1528,
            "unit": "ns/op\t    2864 B/op\t      32 allocs/op",
            "extra": "734348 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1528,
            "unit": "ns/op",
            "extra": "734348 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 2864,
            "unit": "B/op",
            "extra": "734348 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "734348 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1215,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "950774 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1215,
            "unit": "ns/op",
            "extra": "950774 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "950774 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "950774 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 23393,
            "unit": "ns/op\t    3976 B/op\t      56 allocs/op",
            "extra": "49321 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 23393,
            "unit": "ns/op",
            "extra": "49321 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 3976,
            "unit": "B/op",
            "extra": "49321 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 56,
            "unit": "allocs/op",
            "extra": "49321 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1877,
            "unit": "ns/op\t    1072 B/op\t      18 allocs/op",
            "extra": "636856 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1877,
            "unit": "ns/op",
            "extra": "636856 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1072,
            "unit": "B/op",
            "extra": "636856 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "636856 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 23713,
            "unit": "ns/op\t    1824 B/op\t      33 allocs/op",
            "extra": "48301 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 23713,
            "unit": "ns/op",
            "extra": "48301 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1824,
            "unit": "B/op",
            "extra": "48301 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "48301 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 88765,
            "unit": "ns/op\t     816 B/op\t      16 allocs/op",
            "extra": "13647 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 88765,
            "unit": "ns/op",
            "extra": "13647 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 816,
            "unit": "B/op",
            "extra": "13647 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 16,
            "unit": "allocs/op",
            "extra": "13647 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 93137,
            "unit": "ns/op\t     848 B/op\t      18 allocs/op",
            "extra": "12790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 93137,
            "unit": "ns/op",
            "extra": "12790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 848,
            "unit": "B/op",
            "extra": "12790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "12790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 24557,
            "unit": "ns/op\t    1840 B/op\t      33 allocs/op",
            "extra": "49239 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 24557,
            "unit": "ns/op",
            "extra": "49239 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1840,
            "unit": "B/op",
            "extra": "49239 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "49239 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 89273,
            "unit": "ns/op\t     880 B/op\t      17 allocs/op",
            "extra": "12980 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 89273,
            "unit": "ns/op",
            "extra": "12980 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 880,
            "unit": "B/op",
            "extra": "12980 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "12980 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 81814,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "15084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 81814,
            "unit": "ns/op",
            "extra": "15084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "15084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "15084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 29302,
            "unit": "ns/op\t     240 B/op\t       7 allocs/op",
            "extra": "40494 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 29302,
            "unit": "ns/op",
            "extra": "40494 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "40494 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "40494 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 24.69,
            "unit": "ns/op\t     144 B/op\t       1 allocs/op",
            "extra": "45581184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 24.69,
            "unit": "ns/op",
            "extra": "45581184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 144,
            "unit": "B/op",
            "extra": "45581184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "45581184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 31.7,
            "unit": "ns/op\t     104 B/op\t       3 allocs/op",
            "extra": "36775845 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 31.7,
            "unit": "ns/op",
            "extra": "36775845 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 104,
            "unit": "B/op",
            "extra": "36775845 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "36775845 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 13.95,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "79854610 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 13.95,
            "unit": "ns/op",
            "extra": "79854610 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "79854610 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "79854610 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 29865,
            "unit": "ns/op\t     200 B/op\t       5 allocs/op",
            "extra": "39924 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 29865,
            "unit": "ns/op",
            "extra": "39924 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 200,
            "unit": "B/op",
            "extra": "39924 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "39924 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 715.3,
            "unit": "ns/op\t     776 B/op\t      17 allocs/op",
            "extra": "1663084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 715.3,
            "unit": "ns/op",
            "extra": "1663084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "1663084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "1663084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 443.7,
            "unit": "ns/op\t     320 B/op\t       6 allocs/op",
            "extra": "2709177 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 443.7,
            "unit": "ns/op",
            "extra": "2709177 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 320,
            "unit": "B/op",
            "extra": "2709177 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "2709177 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 906.9,
            "unit": "ns/op\t     960 B/op\t      24 allocs/op",
            "extra": "1297860 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 906.9,
            "unit": "ns/op",
            "extra": "1297860 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 960,
            "unit": "B/op",
            "extra": "1297860 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 24,
            "unit": "allocs/op",
            "extra": "1297860 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 30716,
            "unit": "ns/op\t     512 B/op\t      12 allocs/op",
            "extra": "39792 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 30716,
            "unit": "ns/op",
            "extra": "39792 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 512,
            "unit": "B/op",
            "extra": "39792 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "39792 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1188,
            "unit": "ns/op\t    2424 B/op\t      25 allocs/op",
            "extra": "915595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1188,
            "unit": "ns/op",
            "extra": "915595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2424,
            "unit": "B/op",
            "extra": "915595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "915595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 879.1,
            "unit": "ns/op\t     608 B/op\t      11 allocs/op",
            "extra": "1364475 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 879.1,
            "unit": "ns/op",
            "extra": "1364475 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 608,
            "unit": "B/op",
            "extra": "1364475 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "1364475 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1392,
            "unit": "ns/op\t    2624 B/op\t      32 allocs/op",
            "extra": "779120 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1392,
            "unit": "ns/op",
            "extra": "779120 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2624,
            "unit": "B/op",
            "extra": "779120 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "779120 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 31435,
            "unit": "ns/op\t     800 B/op\t      17 allocs/op",
            "extra": "38108 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 31435,
            "unit": "ns/op",
            "extra": "38108 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 800,
            "unit": "B/op",
            "extra": "38108 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "38108 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 30430,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "39657 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 30430,
            "unit": "ns/op",
            "extra": "39657 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "39657 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "39657 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "batolettre@gmail.com",
            "name": "Michael Muré",
            "username": "MichaelMure"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e0f8ba8ef4b9a4a3f219381982130b6388c6a2b",
          "message": "Merge pull request #5 from ucan-wg/graceful-hashes\n\ncrypto: gracefully handle unknown hashes",
          "timestamp": "2026-12-20T18:53:59+01:00",
          "tree_id": "8ad362fedef887677186936b0563ddf240067cc7",
          "url": "https://github.com/ucan-wg/go-did-it/commit/1e0f8ba8ef4b9a4a3f219381982130b6388c6a2b"
        },
        "date": 1797789512602,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it)",
            "value": 101.7,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "11803546 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 101.7,
            "unit": "ns/op",
            "extra": "11803546 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "11803546 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "11803546 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it)",
            "value": 288.9,
            "unit": "ns/op\t     208 B/op\t       3 allocs/op",
            "extra": "4159292 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 288.9,
            "unit": "ns/op",
            "extra": "4159292 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 208,
            "unit": "B/op",
            "extra": "4159292 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4159292 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 13367,
            "unit": "ns/op\t      96 B/op\t       2 allocs/op",
            "extra": "88928 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 13367,
            "unit": "ns/op",
            "extra": "88928 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 96,
            "unit": "B/op",
            "extra": "88928 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "88928 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 12.56,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "89941632 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 12.56,
            "unit": "ns/op",
            "extra": "89941632 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "89941632 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "89941632 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 17.28,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "68567434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 17.28,
            "unit": "ns/op",
            "extra": "68567434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "68567434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "68567434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 17.69,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "68894796 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 17.69,
            "unit": "ns/op",
            "extra": "68894796 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "68894796 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "68894796 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 21.84,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "55857228 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 21.84,
            "unit": "ns/op",
            "extra": "55857228 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "55857228 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "55857228 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 919.6,
            "unit": "ns/op\t     656 B/op\t      17 allocs/op",
            "extra": "1290342 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 919.6,
            "unit": "ns/op",
            "extra": "1290342 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 656,
            "unit": "B/op",
            "extra": "1290342 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "1290342 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 524,
            "unit": "ns/op\t     240 B/op\t       4 allocs/op",
            "extra": "2279744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 524,
            "unit": "ns/op",
            "extra": "2279744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "2279744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 4,
            "unit": "allocs/op",
            "extra": "2279744 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1208,
            "unit": "ns/op\t     936 B/op\t      25 allocs/op",
            "extra": "939505 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1208,
            "unit": "ns/op",
            "extra": "939505 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "939505 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "939505 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 14174,
            "unit": "ns/op\t     400 B/op\t       9 allocs/op",
            "extra": "84588 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 14174,
            "unit": "ns/op",
            "extra": "84588 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "84588 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "84588 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1421,
            "unit": "ns/op\t    2304 B/op\t      25 allocs/op",
            "extra": "805693 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1421,
            "unit": "ns/op",
            "extra": "805693 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2304,
            "unit": "B/op",
            "extra": "805693 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "805693 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 981,
            "unit": "ns/op\t     528 B/op\t       9 allocs/op",
            "extra": "1226138 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 981,
            "unit": "ns/op",
            "extra": "1226138 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 528,
            "unit": "B/op",
            "extra": "1226138 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "1226138 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1755,
            "unit": "ns/op\t    2600 B/op\t      33 allocs/op",
            "extra": "672946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1755,
            "unit": "ns/op",
            "extra": "672946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2600,
            "unit": "B/op",
            "extra": "672946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "672946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 14636,
            "unit": "ns/op\t     688 B/op\t      14 allocs/op",
            "extra": "81681 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 14636,
            "unit": "ns/op",
            "extra": "81681 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 688,
            "unit": "B/op",
            "extra": "81681 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "81681 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 16654,
            "unit": "ns/op\t     152 B/op\t       3 allocs/op",
            "extra": "71812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 16654,
            "unit": "ns/op",
            "extra": "71812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 152,
            "unit": "B/op",
            "extra": "71812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "71812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 39133,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "30602 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 39133,
            "unit": "ns/op",
            "extra": "30602 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "30602 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "30602 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 38587,
            "unit": "ns/op\t      96 B/op\t       3 allocs/op",
            "extra": "29823 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 38587,
            "unit": "ns/op",
            "extra": "29823 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 96,
            "unit": "B/op",
            "extra": "29823 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "29823 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 16824,
            "unit": "ns/op\t     272 B/op\t       6 allocs/op",
            "extra": "71133 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 16824,
            "unit": "ns/op",
            "extra": "71133 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 272,
            "unit": "B/op",
            "extra": "71133 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "71133 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 38503,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "30614 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 38503,
            "unit": "ns/op",
            "extra": "30614 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "30614 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "30614 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 12462,
            "unit": "ns/op\t    1000 B/op\t      18 allocs/op",
            "extra": "95827 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 12462,
            "unit": "ns/op",
            "extra": "95827 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1000,
            "unit": "B/op",
            "extra": "95827 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "95827 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 226.6,
            "unit": "ns/op\t     224 B/op\t       3 allocs/op",
            "extra": "5270686 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 226.6,
            "unit": "ns/op",
            "extra": "5270686 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 224,
            "unit": "B/op",
            "extra": "5270686 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "5270686 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 6724,
            "unit": "ns/op\t     408 B/op\t       8 allocs/op",
            "extra": "174444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 6724,
            "unit": "ns/op",
            "extra": "174444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 408,
            "unit": "B/op",
            "extra": "174444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "174444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 33.08,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "35861174 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 33.08,
            "unit": "ns/op",
            "extra": "35861174 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "35861174 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "35861174 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 11824,
            "unit": "ns/op\t     520 B/op\t      10 allocs/op",
            "extra": "100638 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 11824,
            "unit": "ns/op",
            "extra": "100638 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 520,
            "unit": "B/op",
            "extra": "100638 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "100638 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1408,
            "unit": "ns/op\t    1064 B/op\t      25 allocs/op",
            "extra": "820642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1408,
            "unit": "ns/op",
            "extra": "820642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1064,
            "unit": "B/op",
            "extra": "820642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "820642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 890.6,
            "unit": "ns/op\t     704 B/op\t      12 allocs/op",
            "extra": "1334364 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 890.6,
            "unit": "ns/op",
            "extra": "1334364 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 704,
            "unit": "B/op",
            "extra": "1334364 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "1334364 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 2868,
            "unit": "ns/op\t    2016 B/op\t      48 allocs/op",
            "extra": "408085 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 2868,
            "unit": "ns/op",
            "extra": "408085 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 2016,
            "unit": "B/op",
            "extra": "408085 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 48,
            "unit": "allocs/op",
            "extra": "408085 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 13689,
            "unit": "ns/op\t    1440 B/op\t      29 allocs/op",
            "extra": "86457 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 13689,
            "unit": "ns/op",
            "extra": "86457 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1440,
            "unit": "B/op",
            "extra": "86457 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "86457 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 2061,
            "unit": "ns/op\t    3032 B/op\t      34 allocs/op",
            "extra": "568521 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 2061,
            "unit": "ns/op",
            "extra": "568521 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 3032,
            "unit": "B/op",
            "extra": "568521 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "568521 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1532,
            "unit": "ns/op\t    1104 B/op\t      17 allocs/op",
            "extra": "743065 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1532,
            "unit": "ns/op",
            "extra": "743065 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1104,
            "unit": "B/op",
            "extra": "743065 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "743065 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 3648,
            "unit": "ns/op\t    4064 B/op\t      57 allocs/op",
            "extra": "321084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 3648,
            "unit": "ns/op",
            "extra": "321084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 4064,
            "unit": "B/op",
            "extra": "321084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "321084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 14559,
            "unit": "ns/op\t    1952 B/op\t      34 allocs/op",
            "extra": "81664 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 14559,
            "unit": "ns/op",
            "extra": "81664 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1952,
            "unit": "B/op",
            "extra": "81664 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "81664 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 28352,
            "unit": "ns/op\t    6552 B/op\t      67 allocs/op",
            "extra": "41925 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 28352,
            "unit": "ns/op",
            "extra": "41925 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 6552,
            "unit": "B/op",
            "extra": "41925 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 67,
            "unit": "allocs/op",
            "extra": "41925 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 62715,
            "unit": "ns/op\t    1232 B/op\t      20 allocs/op",
            "extra": "19118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 62715,
            "unit": "ns/op",
            "extra": "19118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "19118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "19118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 62726,
            "unit": "ns/op\t    1240 B/op\t      21 allocs/op",
            "extra": "19123 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 62726,
            "unit": "ns/op",
            "extra": "19123 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1240,
            "unit": "B/op",
            "extra": "19123 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "19123 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 28823,
            "unit": "ns/op\t    7000 B/op\t      75 allocs/op",
            "extra": "41553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 28823,
            "unit": "ns/op",
            "extra": "41553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 7000,
            "unit": "B/op",
            "extra": "41553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 75,
            "unit": "allocs/op",
            "extra": "41553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 62260,
            "unit": "ns/op\t     792 B/op\t      13 allocs/op",
            "extra": "19227 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 62260,
            "unit": "ns/op",
            "extra": "19227 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 792,
            "unit": "B/op",
            "extra": "19227 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "19227 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 58558,
            "unit": "ns/op\t    1232 B/op\t      18 allocs/op",
            "extra": "20403 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 58558,
            "unit": "ns/op",
            "extra": "20403 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "20403 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "20403 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 101393,
            "unit": "ns/op\t    1200 B/op\t      21 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 101393,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1200,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 688.4,
            "unit": "ns/op\t     344 B/op\t       6 allocs/op",
            "extra": "1745010 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 688.4,
            "unit": "ns/op",
            "extra": "1745010 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 344,
            "unit": "B/op",
            "extra": "1745010 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1745010 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 30148,
            "unit": "ns/op\t     544 B/op\t      11 allocs/op",
            "extra": "39511 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 30148,
            "unit": "ns/op",
            "extra": "39511 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 544,
            "unit": "B/op",
            "extra": "39511 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "39511 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 43.91,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "26831928 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 43.91,
            "unit": "ns/op",
            "extra": "26831928 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "26831928 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "26831928 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 99792,
            "unit": "ns/op\t     672 B/op\t      13 allocs/op",
            "extra": "12038 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 99792,
            "unit": "ns/op",
            "extra": "12038 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 672,
            "unit": "B/op",
            "extra": "12038 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "12038 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 1847,
            "unit": "ns/op\t    1192 B/op\t      28 allocs/op",
            "extra": "623358 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 1847,
            "unit": "ns/op",
            "extra": "623358 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1192,
            "unit": "B/op",
            "extra": "623358 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "623358 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 1311,
            "unit": "ns/op\t     776 B/op\t      15 allocs/op",
            "extra": "867932 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 1311,
            "unit": "ns/op",
            "extra": "867932 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "867932 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "867932 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 3485,
            "unit": "ns/op\t    2240 B/op\t      51 allocs/op",
            "extra": "334388 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 3485,
            "unit": "ns/op",
            "extra": "334388 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2240,
            "unit": "B/op",
            "extra": "334388 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "334388 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 102120,
            "unit": "ns/op\t    1728 B/op\t      35 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 102120,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2599,
            "unit": "ns/op\t    3192 B/op\t      37 allocs/op",
            "extra": "447272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2599,
            "unit": "ns/op",
            "extra": "447272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 3192,
            "unit": "B/op",
            "extra": "447272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 37,
            "unit": "allocs/op",
            "extra": "447272 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2069,
            "unit": "ns/op\t    1240 B/op\t      20 allocs/op",
            "extra": "566113 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2069,
            "unit": "ns/op",
            "extra": "566113 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1240,
            "unit": "B/op",
            "extra": "566113 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "566113 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 4468,
            "unit": "ns/op\t    4864 B/op\t      61 allocs/op",
            "extra": "259918 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 4468,
            "unit": "ns/op",
            "extra": "259918 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 4864,
            "unit": "B/op",
            "extra": "259918 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "259918 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 103300,
            "unit": "ns/op\t    2352 B/op\t      40 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 103300,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2352,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 159168,
            "unit": "ns/op\t    6896 B/op\t      69 allocs/op",
            "extra": "7450 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 159168,
            "unit": "ns/op",
            "extra": "7450 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 6896,
            "unit": "B/op",
            "extra": "7450 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 69,
            "unit": "allocs/op",
            "extra": "7450 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 478194,
            "unit": "ns/op\t    1656 B/op\t      28 allocs/op",
            "extra": "2500 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 478194,
            "unit": "ns/op",
            "extra": "2500 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1656,
            "unit": "B/op",
            "extra": "2500 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "2500 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 479127,
            "unit": "ns/op\t    1664 B/op\t      29 allocs/op",
            "extra": "2509 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 479127,
            "unit": "ns/op",
            "extra": "2509 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1664,
            "unit": "B/op",
            "extra": "2509 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "2509 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 159520,
            "unit": "ns/op\t    7392 B/op\t      77 allocs/op",
            "extra": "7444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 159520,
            "unit": "ns/op",
            "extra": "7444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 7392,
            "unit": "B/op",
            "extra": "7444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 77,
            "unit": "allocs/op",
            "extra": "7444 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 478427,
            "unit": "ns/op\t    1168 B/op\t      21 allocs/op",
            "extra": "2516 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 478427,
            "unit": "ns/op",
            "extra": "2516 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1168,
            "unit": "B/op",
            "extra": "2516 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "2516 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 444130,
            "unit": "ns/op\t    1728 B/op\t      30 allocs/op",
            "extra": "2697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 444130,
            "unit": "ns/op",
            "extra": "2697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "2697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "2697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 255769,
            "unit": "ns/op\t    1600 B/op\t      22 allocs/op",
            "extra": "4603 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 255769,
            "unit": "ns/op",
            "extra": "4603 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1600,
            "unit": "B/op",
            "extra": "4603 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "4603 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1071,
            "unit": "ns/op\t     488 B/op\t       6 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1071,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 488,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 74988,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "16002 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 74988,
            "unit": "ns/op",
            "extra": "16002 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "16002 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "16002 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 69.54,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "17204078 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 69.54,
            "unit": "ns/op",
            "extra": "17204078 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "17204078 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "17204078 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 254630,
            "unit": "ns/op\t     896 B/op\t      13 allocs/op",
            "extra": "4674 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 254630,
            "unit": "ns/op",
            "extra": "4674 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "4674 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "4674 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2256,
            "unit": "ns/op\t    1352 B/op\t      28 allocs/op",
            "extra": "516494 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2256,
            "unit": "ns/op",
            "extra": "516494 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1352,
            "unit": "B/op",
            "extra": "516494 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "516494 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1669,
            "unit": "ns/op\t     936 B/op\t      15 allocs/op",
            "extra": "681480 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1669,
            "unit": "ns/op",
            "extra": "681480 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "681480 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "681480 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3987,
            "unit": "ns/op\t    2528 B/op\t      51 allocs/op",
            "extra": "294528 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3987,
            "unit": "ns/op",
            "extra": "294528 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2528,
            "unit": "B/op",
            "extra": "294528 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "294528 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 258080,
            "unit": "ns/op\t    2208 B/op\t      35 allocs/op",
            "extra": "4653 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 258080,
            "unit": "ns/op",
            "extra": "4653 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2208,
            "unit": "B/op",
            "extra": "4653 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "4653 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3268,
            "unit": "ns/op\t    3928 B/op\t      38 allocs/op",
            "extra": "358966 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3268,
            "unit": "ns/op",
            "extra": "358966 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 3928,
            "unit": "B/op",
            "extra": "358966 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 38,
            "unit": "allocs/op",
            "extra": "358966 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2624,
            "unit": "ns/op\t    1496 B/op\t      20 allocs/op",
            "extra": "431886 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2624,
            "unit": "ns/op",
            "extra": "431886 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1496,
            "unit": "B/op",
            "extra": "431886 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "431886 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 5167,
            "unit": "ns/op\t    5216 B/op\t      61 allocs/op",
            "extra": "229288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 5167,
            "unit": "ns/op",
            "extra": "229288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 5216,
            "unit": "B/op",
            "extra": "229288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "229288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 259524,
            "unit": "ns/op\t    2960 B/op\t      40 allocs/op",
            "extra": "4627 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 259524,
            "unit": "ns/op",
            "extra": "4627 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2960,
            "unit": "B/op",
            "extra": "4627 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "4627 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 387035,
            "unit": "ns/op\t    7680 B/op\t      70 allocs/op",
            "extra": "3081 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 387035,
            "unit": "ns/op",
            "extra": "3081 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 7680,
            "unit": "B/op",
            "extra": "3081 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 70,
            "unit": "allocs/op",
            "extra": "3081 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1248673,
            "unit": "ns/op\t    2136 B/op\t      28 allocs/op",
            "extra": "958 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1248673,
            "unit": "ns/op",
            "extra": "958 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2136,
            "unit": "B/op",
            "extra": "958 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "958 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1248359,
            "unit": "ns/op\t    2144 B/op\t      29 allocs/op",
            "extra": "960 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1248359,
            "unit": "ns/op",
            "extra": "960 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2144,
            "unit": "B/op",
            "extra": "960 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "960 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 387069,
            "unit": "ns/op\t    8240 B/op\t      78 allocs/op",
            "extra": "3088 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 387069,
            "unit": "ns/op",
            "extra": "3088 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 8240,
            "unit": "B/op",
            "extra": "3088 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 78,
            "unit": "allocs/op",
            "extra": "3088 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1247270,
            "unit": "ns/op\t    1600 B/op\t      21 allocs/op",
            "extra": "963 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1247270,
            "unit": "ns/op",
            "extra": "963 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1600,
            "unit": "B/op",
            "extra": "963 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "963 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1167336,
            "unit": "ns/op\t    2368 B/op\t      30 allocs/op",
            "extra": "1027 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1167336,
            "unit": "ns/op",
            "extra": "1027 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2368,
            "unit": "B/op",
            "extra": "1027 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "1027 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 39689866,
            "unit": "ns/op\t  521933 B/op\t    4843 allocs/op",
            "extra": "27 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 39689866,
            "unit": "ns/op",
            "extra": "27 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 521933,
            "unit": "B/op",
            "extra": "27 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 4843,
            "unit": "allocs/op",
            "extra": "27 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 5e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 5e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1920,
            "unit": "ns/op\t    1896 B/op\t      33 allocs/op",
            "extra": "609498 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1920,
            "unit": "ns/op",
            "extra": "609498 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1896,
            "unit": "B/op",
            "extra": "609498 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "609498 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 740.7,
            "unit": "ns/op\t     640 B/op\t       7 allocs/op",
            "extra": "1628773 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 740.7,
            "unit": "ns/op",
            "extra": "1628773 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 640,
            "unit": "B/op",
            "extra": "1628773 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1628773 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 12501,
            "unit": "ns/op\t   12816 B/op\t     111 allocs/op",
            "extra": "96584 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 12501,
            "unit": "ns/op",
            "extra": "96584 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 12816,
            "unit": "B/op",
            "extra": "96584 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 111,
            "unit": "allocs/op",
            "extra": "96584 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 113423,
            "unit": "ns/op\t   15344 B/op\t     103 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 113423,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 15344,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2973,
            "unit": "ns/op\t    4664 B/op\t      43 allocs/op",
            "extra": "377094 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2973,
            "unit": "ns/op",
            "extra": "377094 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 4664,
            "unit": "B/op",
            "extra": "377094 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 43,
            "unit": "allocs/op",
            "extra": "377094 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2142,
            "unit": "ns/op\t    1552 B/op\t      12 allocs/op",
            "extra": "534194 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2142,
            "unit": "ns/op",
            "extra": "534194 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1552,
            "unit": "B/op",
            "extra": "534194 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "534194 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 15251,
            "unit": "ns/op\t   19872 B/op\t     119 allocs/op",
            "extra": "78322 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 15251,
            "unit": "ns/op",
            "extra": "78322 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 19872,
            "unit": "B/op",
            "extra": "78322 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 119,
            "unit": "allocs/op",
            "extra": "78322 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 118136,
            "unit": "ns/op\t   18544 B/op\t     108 allocs/op",
            "extra": "9780 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 118136,
            "unit": "ns/op",
            "extra": "9780 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 18544,
            "unit": "B/op",
            "extra": "9780 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 108,
            "unit": "allocs/op",
            "extra": "9780 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 728932,
            "unit": "ns/op\t     760 B/op\t       6 allocs/op",
            "extra": "1647 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 728932,
            "unit": "ns/op",
            "extra": "1647 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 760,
            "unit": "B/op",
            "extra": "1647 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1647 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 24256,
            "unit": "ns/op\t    1624 B/op\t      13 allocs/op",
            "extra": "49248 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 24256,
            "unit": "ns/op",
            "extra": "49248 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1624,
            "unit": "B/op",
            "extra": "49248 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "49248 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 174812096,
            "unit": "ns/op\t 1558905 B/op\t    9431 allocs/op",
            "extra": "25 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 174812096,
            "unit": "ns/op",
            "extra": "25 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1558905,
            "unit": "B/op",
            "extra": "25 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 9431,
            "unit": "allocs/op",
            "extra": "25 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2048,
            "unit": "ns/op\t    2280 B/op\t      33 allocs/op",
            "extra": "574900 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2048,
            "unit": "ns/op",
            "extra": "574900 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2280,
            "unit": "B/op",
            "extra": "574900 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "574900 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 776.6,
            "unit": "ns/op\t     768 B/op\t       7 allocs/op",
            "extra": "1548183 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 776.6,
            "unit": "ns/op",
            "extra": "1548183 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 768,
            "unit": "B/op",
            "extra": "1548183 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1548183 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 16054,
            "unit": "ns/op\t   18912 B/op\t     110 allocs/op",
            "extra": "73868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 16054,
            "unit": "ns/op",
            "extra": "73868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 18912,
            "unit": "B/op",
            "extra": "73868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 110,
            "unit": "allocs/op",
            "extra": "73868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 251610,
            "unit": "ns/op\t   44848 B/op\t     158 allocs/op",
            "extra": "4680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 251610,
            "unit": "ns/op",
            "extra": "4680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44848,
            "unit": "B/op",
            "extra": "4680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 158,
            "unit": "allocs/op",
            "extra": "4680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3520,
            "unit": "ns/op\t    6232 B/op\t      44 allocs/op",
            "extra": "317680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3520,
            "unit": "ns/op",
            "extra": "317680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6232,
            "unit": "B/op",
            "extra": "317680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "317680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2641,
            "unit": "ns/op\t    1968 B/op\t      12 allocs/op",
            "extra": "430580 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2641,
            "unit": "ns/op",
            "extra": "430580 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1968,
            "unit": "B/op",
            "extra": "430580 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "430580 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 20773,
            "unit": "ns/op\t   31440 B/op\t     127 allocs/op",
            "extra": "57855 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 20773,
            "unit": "ns/op",
            "extra": "57855 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 31440,
            "unit": "B/op",
            "extra": "57855 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "57855 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 258313,
            "unit": "ns/op\t   49488 B/op\t     161 allocs/op",
            "extra": "4498 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 258313,
            "unit": "ns/op",
            "extra": "4498 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 49488,
            "unit": "B/op",
            "extra": "4498 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 161,
            "unit": "allocs/op",
            "extra": "4498 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2191794,
            "unit": "ns/op\t   28776 B/op\t      57 allocs/op",
            "extra": "544 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2191794,
            "unit": "ns/op",
            "extra": "544 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 28776,
            "unit": "B/op",
            "extra": "544 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "544 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 119690,
            "unit": "ns/op\t   44360 B/op\t      97 allocs/op",
            "extra": "9445 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 119690,
            "unit": "ns/op",
            "extra": "9445 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44360,
            "unit": "B/op",
            "extra": "9445 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 97,
            "unit": "allocs/op",
            "extra": "9445 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 456372999,
            "unit": "ns/op\t 2223885 B/op\t   10776 allocs/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 456372999,
            "unit": "ns/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2223885,
            "unit": "B/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 10776,
            "unit": "allocs/op",
            "extra": "3 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2193,
            "unit": "ns/op\t    2696 B/op\t      33 allocs/op",
            "extra": "541443 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2193,
            "unit": "ns/op",
            "extra": "541443 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2696,
            "unit": "B/op",
            "extra": "541443 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "541443 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 804.1,
            "unit": "ns/op\t     896 B/op\t       7 allocs/op",
            "extra": "1502437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 804.1,
            "unit": "ns/op",
            "extra": "1502437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "1502437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1502437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 19937,
            "unit": "ns/op\t   25232 B/op\t     114 allocs/op",
            "extra": "61122 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 19937,
            "unit": "ns/op",
            "extra": "61122 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 25232,
            "unit": "B/op",
            "extra": "61122 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 114,
            "unit": "allocs/op",
            "extra": "61122 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 426742,
            "unit": "ns/op\t   62912 B/op\t     166 allocs/op",
            "extra": "2737 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 426742,
            "unit": "ns/op",
            "extra": "2737 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62912,
            "unit": "B/op",
            "extra": "2737 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "2737 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3826,
            "unit": "ns/op\t    6904 B/op\t      44 allocs/op",
            "extra": "307134 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3826,
            "unit": "ns/op",
            "extra": "307134 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6904,
            "unit": "B/op",
            "extra": "307134 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "307134 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3134,
            "unit": "ns/op\t    2480 B/op\t      12 allocs/op",
            "extra": "374169 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3134,
            "unit": "ns/op",
            "extra": "374169 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2480,
            "unit": "B/op",
            "extra": "374169 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "374169 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 24886,
            "unit": "ns/op\t   38160 B/op\t     127 allocs/op",
            "extra": "47848 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 24886,
            "unit": "ns/op",
            "extra": "47848 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38160,
            "unit": "B/op",
            "extra": "47848 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "47848 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 434185,
            "unit": "ns/op\t   68864 B/op\t     169 allocs/op",
            "extra": "2738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 434185,
            "unit": "ns/op",
            "extra": "2738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 68864,
            "unit": "B/op",
            "extra": "2738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 169,
            "unit": "allocs/op",
            "extra": "2738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4878564,
            "unit": "ns/op\t   38264 B/op\t      57 allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4878564,
            "unit": "ns/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38264,
            "unit": "B/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 198289,
            "unit": "ns/op\t   62936 B/op\t     105 allocs/op",
            "extra": "5946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 198289,
            "unit": "ns/op",
            "extra": "5946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62936,
            "unit": "B/op",
            "extra": "5946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 105,
            "unit": "allocs/op",
            "extra": "5946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 31040,
            "unit": "ns/op\t     160 B/op\t       5 allocs/op",
            "extra": "38491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 31040,
            "unit": "ns/op",
            "extra": "38491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 160,
            "unit": "B/op",
            "extra": "38491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "38491 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 23.61,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "49679967 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 23.61,
            "unit": "ns/op",
            "extra": "49679967 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "49679967 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "49679967 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 11350,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "105319 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 11350,
            "unit": "ns/op",
            "extra": "105319 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "105319 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "105319 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 17.88,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "65069918 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 17.88,
            "unit": "ns/op",
            "extra": "65069918 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "65069918 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "65069918 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 28.16,
            "unit": "ns/op\t      40 B/op\t       2 allocs/op",
            "extra": "41718244 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 28.16,
            "unit": "ns/op",
            "extra": "41718244 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 40,
            "unit": "B/op",
            "extra": "41718244 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "41718244 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1191,
            "unit": "ns/op\t     912 B/op\t      23 allocs/op",
            "extra": "967177 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1191,
            "unit": "ns/op",
            "extra": "967177 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 912,
            "unit": "B/op",
            "extra": "967177 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "967177 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 763.7,
            "unit": "ns/op\t     352 B/op\t       6 allocs/op",
            "extra": "1602031 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 763.7,
            "unit": "ns/op",
            "extra": "1602031 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "1602031 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1602031 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 33752,
            "unit": "ns/op\t    1944 B/op\t      47 allocs/op",
            "extra": "35550 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 33752,
            "unit": "ns/op",
            "extra": "35550 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1944,
            "unit": "B/op",
            "extra": "35550 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 47,
            "unit": "allocs/op",
            "extra": "35550 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1254,
            "unit": "ns/op\t     576 B/op\t      13 allocs/op",
            "extra": "905756 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1254,
            "unit": "ns/op",
            "extra": "905756 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 576,
            "unit": "B/op",
            "extra": "905756 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "905756 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1891,
            "unit": "ns/op\t    2864 B/op\t      32 allocs/op",
            "extra": "601915 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1891,
            "unit": "ns/op",
            "extra": "601915 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 2864,
            "unit": "B/op",
            "extra": "601915 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "601915 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1396,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "823404 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1396,
            "unit": "ns/op",
            "extra": "823404 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "823404 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "823404 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 34705,
            "unit": "ns/op\t    3976 B/op\t      56 allocs/op",
            "extra": "34561 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 34705,
            "unit": "ns/op",
            "extra": "34561 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 3976,
            "unit": "B/op",
            "extra": "34561 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 56,
            "unit": "allocs/op",
            "extra": "34561 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 2118,
            "unit": "ns/op\t    1072 B/op\t      18 allocs/op",
            "extra": "553495 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 2118,
            "unit": "ns/op",
            "extra": "553495 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1072,
            "unit": "B/op",
            "extra": "553495 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "553495 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 34928,
            "unit": "ns/op\t    1824 B/op\t      33 allocs/op",
            "extra": "34200 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 34928,
            "unit": "ns/op",
            "extra": "34200 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1824,
            "unit": "B/op",
            "extra": "34200 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "34200 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 122158,
            "unit": "ns/op\t     816 B/op\t      16 allocs/op",
            "extra": "9669 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 122158,
            "unit": "ns/op",
            "extra": "9669 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 816,
            "unit": "B/op",
            "extra": "9669 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 16,
            "unit": "allocs/op",
            "extra": "9669 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 122474,
            "unit": "ns/op\t     824 B/op\t      17 allocs/op",
            "extra": "9964 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 122474,
            "unit": "ns/op",
            "extra": "9964 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 824,
            "unit": "B/op",
            "extra": "9964 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "9964 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 35125,
            "unit": "ns/op\t    1840 B/op\t      33 allocs/op",
            "extra": "34110 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 35125,
            "unit": "ns/op",
            "extra": "34110 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1840,
            "unit": "B/op",
            "extra": "34110 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "34110 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 125829,
            "unit": "ns/op\t     880 B/op\t      17 allocs/op",
            "extra": "9697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 125829,
            "unit": "ns/op",
            "extra": "9697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 880,
            "unit": "B/op",
            "extra": "9697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "9697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 110558,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 110558,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 33542,
            "unit": "ns/op\t     240 B/op\t       7 allocs/op",
            "extra": "35829 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 33542,
            "unit": "ns/op",
            "extra": "35829 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "35829 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "35829 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 34.13,
            "unit": "ns/op\t     144 B/op\t       1 allocs/op",
            "extra": "35042719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 34.13,
            "unit": "ns/op",
            "extra": "35042719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 144,
            "unit": "B/op",
            "extra": "35042719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "35042719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 45.21,
            "unit": "ns/op\t     104 B/op\t       3 allocs/op",
            "extra": "27278106 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 45.21,
            "unit": "ns/op",
            "extra": "27278106 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 104,
            "unit": "B/op",
            "extra": "27278106 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "27278106 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 20.51,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "56691224 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 20.51,
            "unit": "ns/op",
            "extra": "56691224 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "56691224 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "56691224 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 33391,
            "unit": "ns/op\t     200 B/op\t       5 allocs/op",
            "extra": "35892 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 33391,
            "unit": "ns/op",
            "extra": "35892 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 200,
            "unit": "B/op",
            "extra": "35892 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "35892 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 953.9,
            "unit": "ns/op\t     776 B/op\t      17 allocs/op",
            "extra": "1256578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 953.9,
            "unit": "ns/op",
            "extra": "1256578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "1256578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "1256578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 567.3,
            "unit": "ns/op\t     320 B/op\t       6 allocs/op",
            "extra": "2110353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 567.3,
            "unit": "ns/op",
            "extra": "2110353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 320,
            "unit": "B/op",
            "extra": "2110353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "2110353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1201,
            "unit": "ns/op\t     960 B/op\t      24 allocs/op",
            "extra": "919365 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1201,
            "unit": "ns/op",
            "extra": "919365 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 960,
            "unit": "B/op",
            "extra": "919365 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 24,
            "unit": "allocs/op",
            "extra": "919365 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 34403,
            "unit": "ns/op\t     512 B/op\t      12 allocs/op",
            "extra": "35052 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 34403,
            "unit": "ns/op",
            "extra": "35052 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 512,
            "unit": "B/op",
            "extra": "35052 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "35052 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1448,
            "unit": "ns/op\t    2424 B/op\t      25 allocs/op",
            "extra": "788382 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1448,
            "unit": "ns/op",
            "extra": "788382 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2424,
            "unit": "B/op",
            "extra": "788382 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "788382 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1034,
            "unit": "ns/op\t     608 B/op\t      11 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1034,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 608,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1718,
            "unit": "ns/op\t    2624 B/op\t      32 allocs/op",
            "extra": "655192 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1718,
            "unit": "ns/op",
            "extra": "655192 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2624,
            "unit": "B/op",
            "extra": "655192 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "655192 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 34879,
            "unit": "ns/op\t     800 B/op\t      17 allocs/op",
            "extra": "34436 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 34879,
            "unit": "ns/op",
            "extra": "34436 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 800,
            "unit": "B/op",
            "extra": "34436 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "34436 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 33223,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "36003 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 33223,
            "unit": "ns/op",
            "extra": "36003 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "36003 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "36003 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "batolettre@gmail.com",
            "name": "Michael Muré",
            "username": "MichaelMure"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c017758ca2d55f1ed6863e6e95c99aa7b60449ae",
          "message": "Merge pull request #7 from ucan-wg/rsa-hashes\n\ncrypto: don't fail/panic on unsuported/unavailable hashes",
          "timestamp": "2026-12-21T17:07:19+01:00",
          "tree_id": "ec985d6f9d4cb2d2f9cbe902d3685f445d03ad8f",
          "url": "https://github.com/ucan-wg/go-did-it/commit/c017758ca2d55f1ed6863e6e95c99aa7b60449ae"
        },
        "date": 1797869503280,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it)",
            "value": 133.4,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "8915811 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 133.4,
            "unit": "ns/op",
            "extra": "8915811 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "8915811 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8915811 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it)",
            "value": 364.1,
            "unit": "ns/op\t     208 B/op\t       3 allocs/op",
            "extra": "3276162 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 364.1,
            "unit": "ns/op",
            "extra": "3276162 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 208,
            "unit": "B/op",
            "extra": "3276162 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3276162 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 20331,
            "unit": "ns/op\t      96 B/op\t       2 allocs/op",
            "extra": "58628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 20331,
            "unit": "ns/op",
            "extra": "58628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 96,
            "unit": "B/op",
            "extra": "58628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "58628 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 17.77,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "57565521 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 17.77,
            "unit": "ns/op",
            "extra": "57565521 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "57565521 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "57565521 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 23.96,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "47409303 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 23.96,
            "unit": "ns/op",
            "extra": "47409303 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "47409303 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "47409303 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 23.3,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "48300465 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 23.3,
            "unit": "ns/op",
            "extra": "48300465 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "48300465 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "48300465 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 31.57,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "40342562 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 31.57,
            "unit": "ns/op",
            "extra": "40342562 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "40342562 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "40342562 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1302,
            "unit": "ns/op\t     656 B/op\t      17 allocs/op",
            "extra": "866394 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1302,
            "unit": "ns/op",
            "extra": "866394 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 656,
            "unit": "B/op",
            "extra": "866394 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "866394 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 758.1,
            "unit": "ns/op\t     240 B/op\t       4 allocs/op",
            "extra": "1561897 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 758.1,
            "unit": "ns/op",
            "extra": "1561897 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "1561897 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 4,
            "unit": "allocs/op",
            "extra": "1561897 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1709,
            "unit": "ns/op\t     936 B/op\t      25 allocs/op",
            "extra": "651206 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1709,
            "unit": "ns/op",
            "extra": "651206 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "651206 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "651206 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 21529,
            "unit": "ns/op\t     400 B/op\t       9 allocs/op",
            "extra": "55708 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 21529,
            "unit": "ns/op",
            "extra": "55708 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "55708 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "55708 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 2152,
            "unit": "ns/op\t    2304 B/op\t      25 allocs/op",
            "extra": "485174 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 2152,
            "unit": "ns/op",
            "extra": "485174 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2304,
            "unit": "B/op",
            "extra": "485174 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "485174 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1471,
            "unit": "ns/op\t     528 B/op\t       9 allocs/op",
            "extra": "776886 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1471,
            "unit": "ns/op",
            "extra": "776886 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 528,
            "unit": "B/op",
            "extra": "776886 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "776886 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 2593,
            "unit": "ns/op\t    2600 B/op\t      33 allocs/op",
            "extra": "440055 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 2593,
            "unit": "ns/op",
            "extra": "440055 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2600,
            "unit": "B/op",
            "extra": "440055 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "440055 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 22349,
            "unit": "ns/op\t     688 B/op\t      14 allocs/op",
            "extra": "53648 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 22349,
            "unit": "ns/op",
            "extra": "53648 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 688,
            "unit": "B/op",
            "extra": "53648 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "53648 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 24884,
            "unit": "ns/op\t     152 B/op\t       3 allocs/op",
            "extra": "48129 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 24884,
            "unit": "ns/op",
            "extra": "48129 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 152,
            "unit": "B/op",
            "extra": "48129 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "48129 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 58848,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "20510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 58848,
            "unit": "ns/op",
            "extra": "20510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "20510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "20510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 58685,
            "unit": "ns/op\t      96 B/op\t       3 allocs/op",
            "extra": "20478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 58685,
            "unit": "ns/op",
            "extra": "20478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 96,
            "unit": "B/op",
            "extra": "20478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "20478 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 24978,
            "unit": "ns/op\t     272 B/op\t       6 allocs/op",
            "extra": "47594 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 24978,
            "unit": "ns/op",
            "extra": "47594 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 272,
            "unit": "B/op",
            "extra": "47594 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "47594 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 58653,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "20277 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 58653,
            "unit": "ns/op",
            "extra": "20277 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "20277 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "20277 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 16255,
            "unit": "ns/op\t    1000 B/op\t      18 allocs/op",
            "extra": "73117 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 16255,
            "unit": "ns/op",
            "extra": "73117 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1000,
            "unit": "B/op",
            "extra": "73117 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "73117 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 325.2,
            "unit": "ns/op\t     224 B/op\t       3 allocs/op",
            "extra": "3691384 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 325.2,
            "unit": "ns/op",
            "extra": "3691384 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 224,
            "unit": "B/op",
            "extra": "3691384 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3691384 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 9077,
            "unit": "ns/op\t     408 B/op\t       8 allocs/op",
            "extra": "129019 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 9077,
            "unit": "ns/op",
            "extra": "129019 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 408,
            "unit": "B/op",
            "extra": "129019 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "129019 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 38.19,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "30004603 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 38.19,
            "unit": "ns/op",
            "extra": "30004603 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "30004603 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "30004603 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 15475,
            "unit": "ns/op\t     520 B/op\t      10 allocs/op",
            "extra": "76546 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 15475,
            "unit": "ns/op",
            "extra": "76546 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 520,
            "unit": "B/op",
            "extra": "76546 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "76546 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1938,
            "unit": "ns/op\t    1064 B/op\t      25 allocs/op",
            "extra": "582418 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1938,
            "unit": "ns/op",
            "extra": "582418 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1064,
            "unit": "B/op",
            "extra": "582418 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "582418 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1250,
            "unit": "ns/op\t     704 B/op\t      12 allocs/op",
            "extra": "894706 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1250,
            "unit": "ns/op",
            "extra": "894706 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 704,
            "unit": "B/op",
            "extra": "894706 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "894706 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 4107,
            "unit": "ns/op\t    2016 B/op\t      48 allocs/op",
            "extra": "285889 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 4107,
            "unit": "ns/op",
            "extra": "285889 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 2016,
            "unit": "B/op",
            "extra": "285889 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 48,
            "unit": "allocs/op",
            "extra": "285889 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 18262,
            "unit": "ns/op\t    1440 B/op\t      29 allocs/op",
            "extra": "65564 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 18262,
            "unit": "ns/op",
            "extra": "65564 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1440,
            "unit": "B/op",
            "extra": "65564 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "65564 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 2862,
            "unit": "ns/op\t    3032 B/op\t      34 allocs/op",
            "extra": "392536 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 2862,
            "unit": "ns/op",
            "extra": "392536 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 3032,
            "unit": "B/op",
            "extra": "392536 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "392536 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 2134,
            "unit": "ns/op\t    1104 B/op\t      17 allocs/op",
            "extra": "532054 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 2134,
            "unit": "ns/op",
            "extra": "532054 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1104,
            "unit": "B/op",
            "extra": "532054 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "532054 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 5176,
            "unit": "ns/op\t    4064 B/op\t      57 allocs/op",
            "extra": "221630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 5176,
            "unit": "ns/op",
            "extra": "221630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 4064,
            "unit": "B/op",
            "extra": "221630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "221630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 19446,
            "unit": "ns/op\t    1952 B/op\t      34 allocs/op",
            "extra": "60938 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 19446,
            "unit": "ns/op",
            "extra": "60938 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1952,
            "unit": "B/op",
            "extra": "60938 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "60938 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 39172,
            "unit": "ns/op\t    6552 B/op\t      67 allocs/op",
            "extra": "30678 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 39172,
            "unit": "ns/op",
            "extra": "30678 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 6552,
            "unit": "B/op",
            "extra": "30678 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 67,
            "unit": "allocs/op",
            "extra": "30678 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 83016,
            "unit": "ns/op\t    1232 B/op\t      20 allocs/op",
            "extra": "14499 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 83016,
            "unit": "ns/op",
            "extra": "14499 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "14499 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "14499 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 82807,
            "unit": "ns/op\t    1240 B/op\t      21 allocs/op",
            "extra": "14462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 82807,
            "unit": "ns/op",
            "extra": "14462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1240,
            "unit": "B/op",
            "extra": "14462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "14462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 39655,
            "unit": "ns/op\t    7000 B/op\t      75 allocs/op",
            "extra": "30236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 39655,
            "unit": "ns/op",
            "extra": "30236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 7000,
            "unit": "B/op",
            "extra": "30236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 75,
            "unit": "allocs/op",
            "extra": "30236 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 83074,
            "unit": "ns/op\t     792 B/op\t      13 allocs/op",
            "extra": "14592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 83074,
            "unit": "ns/op",
            "extra": "14592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 792,
            "unit": "B/op",
            "extra": "14592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "14592 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 77171,
            "unit": "ns/op\t    1232 B/op\t      18 allocs/op",
            "extra": "15553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 77171,
            "unit": "ns/op",
            "extra": "15553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "15553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "15553 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 157173,
            "unit": "ns/op\t    1200 B/op\t      21 allocs/op",
            "extra": "7252 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 157173,
            "unit": "ns/op",
            "extra": "7252 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1200,
            "unit": "B/op",
            "extra": "7252 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "7252 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 1098,
            "unit": "ns/op\t     344 B/op\t       6 allocs/op",
            "extra": "962288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 1098,
            "unit": "ns/op",
            "extra": "962288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 344,
            "unit": "B/op",
            "extra": "962288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "962288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 45830,
            "unit": "ns/op\t     544 B/op\t      11 allocs/op",
            "extra": "26283 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 45830,
            "unit": "ns/op",
            "extra": "26283 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 544,
            "unit": "B/op",
            "extra": "26283 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "26283 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 53.69,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "21661029 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 53.69,
            "unit": "ns/op",
            "extra": "21661029 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "21661029 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "21661029 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 156902,
            "unit": "ns/op\t     672 B/op\t      13 allocs/op",
            "extra": "7530 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 156902,
            "unit": "ns/op",
            "extra": "7530 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 672,
            "unit": "B/op",
            "extra": "7530 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "7530 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2824,
            "unit": "ns/op\t    1192 B/op\t      28 allocs/op",
            "extra": "404905 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2824,
            "unit": "ns/op",
            "extra": "404905 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1192,
            "unit": "B/op",
            "extra": "404905 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "404905 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2031,
            "unit": "ns/op\t     776 B/op\t      15 allocs/op",
            "extra": "562308 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2031,
            "unit": "ns/op",
            "extra": "562308 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "562308 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "562308 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 5139,
            "unit": "ns/op\t    2240 B/op\t      51 allocs/op",
            "extra": "227613 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 5139,
            "unit": "ns/op",
            "extra": "227613 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2240,
            "unit": "B/op",
            "extra": "227613 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "227613 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 161779,
            "unit": "ns/op\t    1728 B/op\t      35 allocs/op",
            "extra": "7225 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 161779,
            "unit": "ns/op",
            "extra": "7225 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "7225 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "7225 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 3836,
            "unit": "ns/op\t    3192 B/op\t      37 allocs/op",
            "extra": "292004 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 3836,
            "unit": "ns/op",
            "extra": "292004 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 3192,
            "unit": "B/op",
            "extra": "292004 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 37,
            "unit": "allocs/op",
            "extra": "292004 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 3069,
            "unit": "ns/op\t    1240 B/op\t      20 allocs/op",
            "extra": "383096 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 3069,
            "unit": "ns/op",
            "extra": "383096 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1240,
            "unit": "B/op",
            "extra": "383096 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "383096 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 6543,
            "unit": "ns/op\t    4864 B/op\t      61 allocs/op",
            "extra": "180112 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 6543,
            "unit": "ns/op",
            "extra": "180112 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 4864,
            "unit": "B/op",
            "extra": "180112 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "180112 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 161990,
            "unit": "ns/op\t    2352 B/op\t      40 allocs/op",
            "extra": "7393 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 161990,
            "unit": "ns/op",
            "extra": "7393 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2352,
            "unit": "B/op",
            "extra": "7393 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "7393 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 247480,
            "unit": "ns/op\t    6896 B/op\t      69 allocs/op",
            "extra": "4868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 247480,
            "unit": "ns/op",
            "extra": "4868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 6896,
            "unit": "B/op",
            "extra": "4868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 69,
            "unit": "allocs/op",
            "extra": "4868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 749309,
            "unit": "ns/op\t    1656 B/op\t      28 allocs/op",
            "extra": "1604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 749309,
            "unit": "ns/op",
            "extra": "1604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1656,
            "unit": "B/op",
            "extra": "1604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "1604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 753262,
            "unit": "ns/op\t    1664 B/op\t      29 allocs/op",
            "extra": "1569 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 753262,
            "unit": "ns/op",
            "extra": "1569 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1664,
            "unit": "B/op",
            "extra": "1569 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "1569 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 247331,
            "unit": "ns/op\t    7392 B/op\t      77 allocs/op",
            "extra": "4468 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 247331,
            "unit": "ns/op",
            "extra": "4468 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 7392,
            "unit": "B/op",
            "extra": "4468 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 77,
            "unit": "allocs/op",
            "extra": "4468 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 753790,
            "unit": "ns/op\t    1168 B/op\t      21 allocs/op",
            "extra": "1590 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 753790,
            "unit": "ns/op",
            "extra": "1590 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1168,
            "unit": "B/op",
            "extra": "1590 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "1590 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 700300,
            "unit": "ns/op\t    1728 B/op\t      30 allocs/op",
            "extra": "1719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 700300,
            "unit": "ns/op",
            "extra": "1719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "1719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "1719 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 479420,
            "unit": "ns/op\t    1600 B/op\t      22 allocs/op",
            "extra": "2457 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 479420,
            "unit": "ns/op",
            "extra": "2457 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1600,
            "unit": "B/op",
            "extra": "2457 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "2457 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1834,
            "unit": "ns/op\t     488 B/op\t       6 allocs/op",
            "extra": "589449 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1834,
            "unit": "ns/op",
            "extra": "589449 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 488,
            "unit": "B/op",
            "extra": "589449 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "589449 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 126913,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "9500 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 126913,
            "unit": "ns/op",
            "extra": "9500 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "9500 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "9500 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 95.22,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "12222222 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 95.22,
            "unit": "ns/op",
            "extra": "12222222 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "12222222 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12222222 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 477381,
            "unit": "ns/op\t     896 B/op\t      13 allocs/op",
            "extra": "2474 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 477381,
            "unit": "ns/op",
            "extra": "2474 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "2474 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "2474 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3628,
            "unit": "ns/op\t    1352 B/op\t      28 allocs/op",
            "extra": "316609 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3628,
            "unit": "ns/op",
            "extra": "316609 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1352,
            "unit": "B/op",
            "extra": "316609 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "316609 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2795,
            "unit": "ns/op\t     936 B/op\t      15 allocs/op",
            "extra": "418178 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2795,
            "unit": "ns/op",
            "extra": "418178 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "418178 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "418178 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 5984,
            "unit": "ns/op\t    2528 B/op\t      51 allocs/op",
            "extra": "197828 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 5984,
            "unit": "ns/op",
            "extra": "197828 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2528,
            "unit": "B/op",
            "extra": "197828 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "197828 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 488435,
            "unit": "ns/op\t    2208 B/op\t      35 allocs/op",
            "extra": "2482 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 488435,
            "unit": "ns/op",
            "extra": "2482 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2208,
            "unit": "B/op",
            "extra": "2482 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "2482 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 4862,
            "unit": "ns/op\t    3928 B/op\t      38 allocs/op",
            "extra": "230745 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 4862,
            "unit": "ns/op",
            "extra": "230745 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 3928,
            "unit": "B/op",
            "extra": "230745 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 38,
            "unit": "allocs/op",
            "extra": "230745 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 4071,
            "unit": "ns/op\t    1496 B/op\t      20 allocs/op",
            "extra": "287578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 4071,
            "unit": "ns/op",
            "extra": "287578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1496,
            "unit": "B/op",
            "extra": "287578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "287578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 7486,
            "unit": "ns/op\t    5216 B/op\t      61 allocs/op",
            "extra": "153403 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 7486,
            "unit": "ns/op",
            "extra": "153403 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 5216,
            "unit": "B/op",
            "extra": "153403 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "153403 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 484140,
            "unit": "ns/op\t    2960 B/op\t      40 allocs/op",
            "extra": "2456 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 484140,
            "unit": "ns/op",
            "extra": "2456 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2960,
            "unit": "B/op",
            "extra": "2456 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "2456 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 691093,
            "unit": "ns/op\t    7680 B/op\t      70 allocs/op",
            "extra": "1681 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 691093,
            "unit": "ns/op",
            "extra": "1681 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 7680,
            "unit": "B/op",
            "extra": "1681 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 70,
            "unit": "allocs/op",
            "extra": "1681 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2353427,
            "unit": "ns/op\t    2136 B/op\t      28 allocs/op",
            "extra": "507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2353427,
            "unit": "ns/op",
            "extra": "507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2136,
            "unit": "B/op",
            "extra": "507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2361767,
            "unit": "ns/op\t    2144 B/op\t      29 allocs/op",
            "extra": "507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2361767,
            "unit": "ns/op",
            "extra": "507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2144,
            "unit": "B/op",
            "extra": "507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "507 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 692329,
            "unit": "ns/op\t    8240 B/op\t      78 allocs/op",
            "extra": "1682 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 692329,
            "unit": "ns/op",
            "extra": "1682 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 8240,
            "unit": "B/op",
            "extra": "1682 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 78,
            "unit": "allocs/op",
            "extra": "1682 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2347889,
            "unit": "ns/op\t    1600 B/op\t      21 allocs/op",
            "extra": "510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2347889,
            "unit": "ns/op",
            "extra": "510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1600,
            "unit": "B/op",
            "extra": "510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2234586,
            "unit": "ns/op\t    2369 B/op\t      30 allocs/op",
            "extra": "536 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2234586,
            "unit": "ns/op",
            "extra": "536 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2369,
            "unit": "B/op",
            "extra": "536 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "536 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 62357333,
            "unit": "ns/op\t  480238 B/op\t    4456 allocs/op",
            "extra": "24 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 62357333,
            "unit": "ns/op",
            "extra": "24 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 480238,
            "unit": "B/op",
            "extra": "24 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 4456,
            "unit": "allocs/op",
            "extra": "24 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2574,
            "unit": "ns/op\t    1896 B/op\t      33 allocs/op",
            "extra": "422259 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2574,
            "unit": "ns/op",
            "extra": "422259 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1896,
            "unit": "B/op",
            "extra": "422259 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "422259 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1067,
            "unit": "ns/op\t     640 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1067,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 640,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 16538,
            "unit": "ns/op\t   12760 B/op\t     109 allocs/op",
            "extra": "73677 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 16538,
            "unit": "ns/op",
            "extra": "73677 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 12760,
            "unit": "B/op",
            "extra": "73677 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 109,
            "unit": "allocs/op",
            "extra": "73677 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 146470,
            "unit": "ns/op\t   15344 B/op\t     103 allocs/op",
            "extra": "8056 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 146470,
            "unit": "ns/op",
            "extra": "8056 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 15344,
            "unit": "B/op",
            "extra": "8056 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 103,
            "unit": "allocs/op",
            "extra": "8056 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4128,
            "unit": "ns/op\t    4664 B/op\t      43 allocs/op",
            "extra": "277509 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4128,
            "unit": "ns/op",
            "extra": "277509 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 4664,
            "unit": "B/op",
            "extra": "277509 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 43,
            "unit": "allocs/op",
            "extra": "277509 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3161,
            "unit": "ns/op\t    1552 B/op\t      12 allocs/op",
            "extra": "375321 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3161,
            "unit": "ns/op",
            "extra": "375321 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1552,
            "unit": "B/op",
            "extra": "375321 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "375321 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 20212,
            "unit": "ns/op\t   20040 B/op\t     125 allocs/op",
            "extra": "60625 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 20212,
            "unit": "ns/op",
            "extra": "60625 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 20040,
            "unit": "B/op",
            "extra": "60625 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 125,
            "unit": "allocs/op",
            "extra": "60625 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 152913,
            "unit": "ns/op\t   18496 B/op\t     108 allocs/op",
            "extra": "7734 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 152913,
            "unit": "ns/op",
            "extra": "7734 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 18496,
            "unit": "B/op",
            "extra": "7734 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 108,
            "unit": "allocs/op",
            "extra": "7734 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1186012,
            "unit": "ns/op\t     760 B/op\t       6 allocs/op",
            "extra": "1009 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1186012,
            "unit": "ns/op",
            "extra": "1009 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 760,
            "unit": "B/op",
            "extra": "1009 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1009 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 34573,
            "unit": "ns/op\t    1624 B/op\t      13 allocs/op",
            "extra": "34653 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 34573,
            "unit": "ns/op",
            "extra": "34653 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1624,
            "unit": "B/op",
            "extra": "34653 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "34653 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 264458750,
            "unit": "ns/op\t 1507110 B/op\t    9059 allocs/op",
            "extra": "24 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 264458750,
            "unit": "ns/op",
            "extra": "24 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1507110,
            "unit": "B/op",
            "extra": "24 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 9059,
            "unit": "allocs/op",
            "extra": "24 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 5e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 5e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2754,
            "unit": "ns/op\t    2280 B/op\t      33 allocs/op",
            "extra": "425110 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2754,
            "unit": "ns/op",
            "extra": "425110 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2280,
            "unit": "B/op",
            "extra": "425110 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "425110 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1102,
            "unit": "ns/op\t     768 B/op\t       7 allocs/op",
            "extra": "1101202 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1102,
            "unit": "ns/op",
            "extra": "1101202 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 768,
            "unit": "B/op",
            "extra": "1101202 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1101202 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 21180,
            "unit": "ns/op\t   19280 B/op\t     114 allocs/op",
            "extra": "57230 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 21180,
            "unit": "ns/op",
            "extra": "57230 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 19280,
            "unit": "B/op",
            "extra": "57230 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 114,
            "unit": "allocs/op",
            "extra": "57230 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 330230,
            "unit": "ns/op\t   44848 B/op\t     158 allocs/op",
            "extra": "3626 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 330230,
            "unit": "ns/op",
            "extra": "3626 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44848,
            "unit": "B/op",
            "extra": "3626 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 158,
            "unit": "allocs/op",
            "extra": "3626 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4835,
            "unit": "ns/op\t    6232 B/op\t      44 allocs/op",
            "extra": "242660 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4835,
            "unit": "ns/op",
            "extra": "242660 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6232,
            "unit": "B/op",
            "extra": "242660 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "242660 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3592,
            "unit": "ns/op\t    1968 B/op\t      12 allocs/op",
            "extra": "313609 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3592,
            "unit": "ns/op",
            "extra": "313609 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1968,
            "unit": "B/op",
            "extra": "313609 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "313609 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 26996,
            "unit": "ns/op\t   31440 B/op\t     127 allocs/op",
            "extra": "43579 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 26996,
            "unit": "ns/op",
            "extra": "43579 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 31440,
            "unit": "B/op",
            "extra": "43579 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "43579 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 337782,
            "unit": "ns/op\t   49504 B/op\t     161 allocs/op",
            "extra": "3505 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 337782,
            "unit": "ns/op",
            "extra": "3505 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 49504,
            "unit": "B/op",
            "extra": "3505 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 161,
            "unit": "allocs/op",
            "extra": "3505 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3392419,
            "unit": "ns/op\t   28776 B/op\t      57 allocs/op",
            "extra": "354 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3392419,
            "unit": "ns/op",
            "extra": "354 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 28776,
            "unit": "B/op",
            "extra": "354 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "354 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 158019,
            "unit": "ns/op\t   44360 B/op\t      97 allocs/op",
            "extra": "6432 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 158019,
            "unit": "ns/op",
            "extra": "6432 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44360,
            "unit": "B/op",
            "extra": "6432 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 97,
            "unit": "allocs/op",
            "extra": "6432 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 335227694,
            "unit": "ns/op\t 1687572 B/op\t    6565 allocs/op",
            "extra": "4 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 335227694,
            "unit": "ns/op",
            "extra": "4 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1687572,
            "unit": "B/op",
            "extra": "4 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 6565,
            "unit": "allocs/op",
            "extra": "4 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 5e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 5e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2967,
            "unit": "ns/op\t    2696 B/op\t      33 allocs/op",
            "extra": "369242 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2967,
            "unit": "ns/op",
            "extra": "369242 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2696,
            "unit": "B/op",
            "extra": "369242 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "369242 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1155,
            "unit": "ns/op\t     896 B/op\t       7 allocs/op",
            "extra": "963087 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1155,
            "unit": "ns/op",
            "extra": "963087 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "963087 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "963087 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 26786,
            "unit": "ns/op\t   25176 B/op\t     112 allocs/op",
            "extra": "44049 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 26786,
            "unit": "ns/op",
            "extra": "44049 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 25176,
            "unit": "B/op",
            "extra": "44049 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 112,
            "unit": "allocs/op",
            "extra": "44049 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 554627,
            "unit": "ns/op\t   62944 B/op\t     166 allocs/op",
            "extra": "2084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 554627,
            "unit": "ns/op",
            "extra": "2084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62944,
            "unit": "B/op",
            "extra": "2084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 166,
            "unit": "allocs/op",
            "extra": "2084 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 5479,
            "unit": "ns/op\t    6904 B/op\t      44 allocs/op",
            "extra": "209106 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 5479,
            "unit": "ns/op",
            "extra": "209106 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6904,
            "unit": "B/op",
            "extra": "209106 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "209106 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4392,
            "unit": "ns/op\t    2480 B/op\t      12 allocs/op",
            "extra": "272868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4392,
            "unit": "ns/op",
            "extra": "272868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2480,
            "unit": "B/op",
            "extra": "272868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "272868 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 33497,
            "unit": "ns/op\t   38160 B/op\t     127 allocs/op",
            "extra": "35793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 33497,
            "unit": "ns/op",
            "extra": "35793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38160,
            "unit": "B/op",
            "extra": "35793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "35793 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 568177,
            "unit": "ns/op\t   68896 B/op\t     169 allocs/op",
            "extra": "2122 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 568177,
            "unit": "ns/op",
            "extra": "2122 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 68896,
            "unit": "B/op",
            "extra": "2122 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 169,
            "unit": "allocs/op",
            "extra": "2122 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 7058462,
            "unit": "ns/op\t   38264 B/op\t      57 allocs/op",
            "extra": "172 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 7058462,
            "unit": "ns/op",
            "extra": "172 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38264,
            "unit": "B/op",
            "extra": "172 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "172 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 271003,
            "unit": "ns/op\t   62936 B/op\t     105 allocs/op",
            "extra": "4288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 271003,
            "unit": "ns/op",
            "extra": "4288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62936,
            "unit": "B/op",
            "extra": "4288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 105,
            "unit": "allocs/op",
            "extra": "4288 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 38405,
            "unit": "ns/op\t     160 B/op\t       5 allocs/op",
            "extra": "31114 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 38405,
            "unit": "ns/op",
            "extra": "31114 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 160,
            "unit": "B/op",
            "extra": "31114 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "31114 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 33.54,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "33509442 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 33.54,
            "unit": "ns/op",
            "extra": "33509442 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "33509442 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "33509442 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 13368,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "89838 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 13368,
            "unit": "ns/op",
            "extra": "89838 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "89838 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "89838 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 24.34,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "47463042 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 24.34,
            "unit": "ns/op",
            "extra": "47463042 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "47463042 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "47463042 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 45.82,
            "unit": "ns/op\t      40 B/op\t       2 allocs/op",
            "extra": "26175496 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 45.82,
            "unit": "ns/op",
            "extra": "26175496 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 40,
            "unit": "B/op",
            "extra": "26175496 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "26175496 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1723,
            "unit": "ns/op\t     912 B/op\t      23 allocs/op",
            "extra": "705421 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1723,
            "unit": "ns/op",
            "extra": "705421 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 912,
            "unit": "B/op",
            "extra": "705421 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "705421 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1078,
            "unit": "ns/op\t     352 B/op\t       6 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1078,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 42373,
            "unit": "ns/op\t    1944 B/op\t      47 allocs/op",
            "extra": "28149 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 42373,
            "unit": "ns/op",
            "extra": "28149 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1944,
            "unit": "B/op",
            "extra": "28149 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 47,
            "unit": "allocs/op",
            "extra": "28149 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1798,
            "unit": "ns/op\t     576 B/op\t      13 allocs/op",
            "extra": "627600 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1798,
            "unit": "ns/op",
            "extra": "627600 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 576,
            "unit": "B/op",
            "extra": "627600 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "627600 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 2612,
            "unit": "ns/op\t    2864 B/op\t      32 allocs/op",
            "extra": "429202 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 2612,
            "unit": "ns/op",
            "extra": "429202 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 2864,
            "unit": "B/op",
            "extra": "429202 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "429202 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1944,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "579104 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1944,
            "unit": "ns/op",
            "extra": "579104 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "579104 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "579104 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 43739,
            "unit": "ns/op\t    3976 B/op\t      56 allocs/op",
            "extra": "27378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 43739,
            "unit": "ns/op",
            "extra": "27378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 3976,
            "unit": "B/op",
            "extra": "27378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 56,
            "unit": "allocs/op",
            "extra": "27378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 2939,
            "unit": "ns/op\t    1072 B/op\t      18 allocs/op",
            "extra": "389578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 2939,
            "unit": "ns/op",
            "extra": "389578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1072,
            "unit": "B/op",
            "extra": "389578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "389578 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 44483,
            "unit": "ns/op\t    1824 B/op\t      33 allocs/op",
            "extra": "26812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 44483,
            "unit": "ns/op",
            "extra": "26812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1824,
            "unit": "B/op",
            "extra": "26812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "26812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 158119,
            "unit": "ns/op\t     816 B/op\t      16 allocs/op",
            "extra": "7510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 158119,
            "unit": "ns/op",
            "extra": "7510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 816,
            "unit": "B/op",
            "extra": "7510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 16,
            "unit": "allocs/op",
            "extra": "7510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 157929,
            "unit": "ns/op\t     824 B/op\t      17 allocs/op",
            "extra": "7622 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 157929,
            "unit": "ns/op",
            "extra": "7622 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 824,
            "unit": "B/op",
            "extra": "7622 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "7622 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 44424,
            "unit": "ns/op\t    1840 B/op\t      33 allocs/op",
            "extra": "26778 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 44424,
            "unit": "ns/op",
            "extra": "26778 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1840,
            "unit": "B/op",
            "extra": "26778 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "26778 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 158797,
            "unit": "ns/op\t     880 B/op\t      17 allocs/op",
            "extra": "7060 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 158797,
            "unit": "ns/op",
            "extra": "7060 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 880,
            "unit": "B/op",
            "extra": "7060 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "7060 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 143332,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "8085 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 143332,
            "unit": "ns/op",
            "extra": "8085 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "8085 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8085 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 51048,
            "unit": "ns/op\t     240 B/op\t       7 allocs/op",
            "extra": "23529 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 51048,
            "unit": "ns/op",
            "extra": "23529 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "23529 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "23529 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 47.08,
            "unit": "ns/op\t     144 B/op\t       1 allocs/op",
            "extra": "27270633 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 47.08,
            "unit": "ns/op",
            "extra": "27270633 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 144,
            "unit": "B/op",
            "extra": "27270633 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "27270633 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 57.9,
            "unit": "ns/op\t     104 B/op\t       3 allocs/op",
            "extra": "20021817 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 57.9,
            "unit": "ns/op",
            "extra": "20021817 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 104,
            "unit": "B/op",
            "extra": "20021817 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "20021817 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 28.38,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "41489805 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 28.38,
            "unit": "ns/op",
            "extra": "41489805 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "41489805 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "41489805 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 50743,
            "unit": "ns/op\t     200 B/op\t       5 allocs/op",
            "extra": "23646 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 50743,
            "unit": "ns/op",
            "extra": "23646 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 200,
            "unit": "B/op",
            "extra": "23646 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "23646 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1330,
            "unit": "ns/op\t     776 B/op\t      17 allocs/op",
            "extra": "834423 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1330,
            "unit": "ns/op",
            "extra": "834423 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "834423 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "834423 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 927.7,
            "unit": "ns/op\t     320 B/op\t       6 allocs/op",
            "extra": "1284780 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 927.7,
            "unit": "ns/op",
            "extra": "1284780 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 320,
            "unit": "B/op",
            "extra": "1284780 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1284780 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1653,
            "unit": "ns/op\t     960 B/op\t      24 allocs/op",
            "extra": "678909 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1653,
            "unit": "ns/op",
            "extra": "678909 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 960,
            "unit": "B/op",
            "extra": "678909 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 24,
            "unit": "allocs/op",
            "extra": "678909 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 52188,
            "unit": "ns/op\t     512 B/op\t      12 allocs/op",
            "extra": "22990 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 52188,
            "unit": "ns/op",
            "extra": "22990 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 512,
            "unit": "B/op",
            "extra": "22990 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "22990 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 2172,
            "unit": "ns/op\t    2424 B/op\t      25 allocs/op",
            "extra": "488551 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 2172,
            "unit": "ns/op",
            "extra": "488551 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2424,
            "unit": "B/op",
            "extra": "488551 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "488551 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1564,
            "unit": "ns/op\t     608 B/op\t      11 allocs/op",
            "extra": "708639 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1564,
            "unit": "ns/op",
            "extra": "708639 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 608,
            "unit": "B/op",
            "extra": "708639 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "708639 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 2657,
            "unit": "ns/op\t    2624 B/op\t      32 allocs/op",
            "extra": "465073 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 2657,
            "unit": "ns/op",
            "extra": "465073 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2624,
            "unit": "B/op",
            "extra": "465073 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "465073 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 53034,
            "unit": "ns/op\t     800 B/op\t      17 allocs/op",
            "extra": "22680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 53034,
            "unit": "ns/op",
            "extra": "22680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 800,
            "unit": "B/op",
            "extra": "22680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "22680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 50782,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "23738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 50782,
            "unit": "ns/op",
            "extra": "23738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "23738 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "23738 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "batolettre@gmail.com",
            "name": "Michael Muré",
            "username": "MichaelMure"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aa20074c6f4b5a8d7ecc35047853aab393fda28f",
          "message": "Merge pull request #8 from ucan-wg/x25519-notes\n\nx25519: add notes in comments about sharing keys for signing+exchange",
          "timestamp": "2026-12-21T18:14:15+01:00",
          "tree_id": "6bd07e8dd7278c53d047d8853b198684ee418117",
          "url": "https://github.com/ucan-wg/go-did-it/commit/aa20074c6f4b5a8d7ecc35047853aab393fda28f"
        },
        "date": 1797873505730,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it)",
            "value": 132.4,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "9156892 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 132.4,
            "unit": "ns/op",
            "extra": "9156892 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "9156892 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDIDSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "9156892 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it)",
            "value": 342.2,
            "unit": "ns/op\t     208 B/op\t       3 allocs/op",
            "extra": "3504524 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - ns/op",
            "value": 342.2,
            "unit": "ns/op",
            "extra": "3504524 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - B/op",
            "value": 208,
            "unit": "B/op",
            "extra": "3504524 times\n4 procs"
          },
          {
            "name": "BenchmarkHasValidDidUrlSyntax (github.com/ucan-wg/go-did-it) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "3504524 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 17452,
            "unit": "ns/op\t      96 B/op\t       2 allocs/op",
            "extra": "67740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 17452,
            "unit": "ns/op",
            "extra": "67740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 96,
            "unit": "B/op",
            "extra": "67740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "67740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 16.69,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "73238731 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 16.69,
            "unit": "ns/op",
            "extra": "73238731 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "73238731 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "73238731 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 23.13,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "51216987 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 23.13,
            "unit": "ns/op",
            "extra": "51216987 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "51216987 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "51216987 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 22.75,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "51749434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 22.75,
            "unit": "ns/op",
            "extra": "51749434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "51749434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "51749434 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 28.5,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "40001911 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 28.5,
            "unit": "ns/op",
            "extra": "40001911 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "40001911 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "40001911 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1176,
            "unit": "ns/op\t     656 B/op\t      17 allocs/op",
            "extra": "947054 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1176,
            "unit": "ns/op",
            "extra": "947054 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 656,
            "unit": "B/op",
            "extra": "947054 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "947054 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 670.2,
            "unit": "ns/op\t     240 B/op\t       4 allocs/op",
            "extra": "1790022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 670.2,
            "unit": "ns/op",
            "extra": "1790022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "1790022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 4,
            "unit": "allocs/op",
            "extra": "1790022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1539,
            "unit": "ns/op\t     936 B/op\t      25 allocs/op",
            "extra": "714774 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1539,
            "unit": "ns/op",
            "extra": "714774 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "714774 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "714774 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 18553,
            "unit": "ns/op\t     400 B/op\t       9 allocs/op",
            "extra": "64497 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 18553,
            "unit": "ns/op",
            "extra": "64497 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 400,
            "unit": "B/op",
            "extra": "64497 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "64497 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1871,
            "unit": "ns/op\t    2304 B/op\t      25 allocs/op",
            "extra": "603118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1871,
            "unit": "ns/op",
            "extra": "603118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2304,
            "unit": "B/op",
            "extra": "603118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "603118 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 1208,
            "unit": "ns/op\t     528 B/op\t       9 allocs/op",
            "extra": "832004 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 1208,
            "unit": "ns/op",
            "extra": "832004 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 528,
            "unit": "B/op",
            "extra": "832004 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "832004 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 2239,
            "unit": "ns/op\t    2600 B/op\t      33 allocs/op",
            "extra": "504841 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 2239,
            "unit": "ns/op",
            "extra": "504841 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 2600,
            "unit": "B/op",
            "extra": "504841 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "504841 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 19294,
            "unit": "ns/op\t     688 B/op\t      14 allocs/op",
            "extra": "62308 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 19294,
            "unit": "ns/op",
            "extra": "62308 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 688,
            "unit": "B/op",
            "extra": "62308 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 14,
            "unit": "allocs/op",
            "extra": "62308 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 21589,
            "unit": "ns/op\t     152 B/op\t       3 allocs/op",
            "extra": "55305 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 21589,
            "unit": "ns/op",
            "extra": "55305 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 152,
            "unit": "B/op",
            "extra": "55305 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "55305 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 49853,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "23958 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 49853,
            "unit": "ns/op",
            "extra": "23958 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "23958 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "23958 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 49599,
            "unit": "ns/op\t      96 B/op\t       3 allocs/op",
            "extra": "24264 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 49599,
            "unit": "ns/op",
            "extra": "24264 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 96,
            "unit": "B/op",
            "extra": "24264 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "24264 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 21936,
            "unit": "ns/op\t     272 B/op\t       6 allocs/op",
            "extra": "54595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 21936,
            "unit": "ns/op",
            "extra": "54595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 272,
            "unit": "B/op",
            "extra": "54595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "54595 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519)",
            "value": 50530,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "24115 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - ns/op",
            "value": 50530,
            "unit": "ns/op",
            "extra": "24115 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "24115 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/ed25519) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "24115 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 15412,
            "unit": "ns/op\t    1000 B/op\t      18 allocs/op",
            "extra": "77055 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 15412,
            "unit": "ns/op",
            "extra": "77055 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1000,
            "unit": "B/op",
            "extra": "77055 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "77055 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 296.8,
            "unit": "ns/op\t     224 B/op\t       3 allocs/op",
            "extra": "4018220 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 296.8,
            "unit": "ns/op",
            "extra": "4018220 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 224,
            "unit": "B/op",
            "extra": "4018220 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "4018220 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 8387,
            "unit": "ns/op\t     408 B/op\t       8 allocs/op",
            "extra": "137392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 8387,
            "unit": "ns/op",
            "extra": "137392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 408,
            "unit": "B/op",
            "extra": "137392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "137392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 42.49,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "27365582 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 42.49,
            "unit": "ns/op",
            "extra": "27365582 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "27365582 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "27365582 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 15040,
            "unit": "ns/op\t     520 B/op\t      10 allocs/op",
            "extra": "80648 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 15040,
            "unit": "ns/op",
            "extra": "80648 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 520,
            "unit": "B/op",
            "extra": "80648 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 10,
            "unit": "allocs/op",
            "extra": "80648 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1839,
            "unit": "ns/op\t    1064 B/op\t      25 allocs/op",
            "extra": "616368 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1839,
            "unit": "ns/op",
            "extra": "616368 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1064,
            "unit": "B/op",
            "extra": "616368 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "616368 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1149,
            "unit": "ns/op\t     704 B/op\t      12 allocs/op",
            "extra": "990432 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1149,
            "unit": "ns/op",
            "extra": "990432 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 704,
            "unit": "B/op",
            "extra": "990432 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "990432 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 3700,
            "unit": "ns/op\t    2016 B/op\t      48 allocs/op",
            "extra": "311048 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 3700,
            "unit": "ns/op",
            "extra": "311048 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 2016,
            "unit": "B/op",
            "extra": "311048 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 48,
            "unit": "allocs/op",
            "extra": "311048 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 17221,
            "unit": "ns/op\t    1440 B/op\t      29 allocs/op",
            "extra": "69327 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 17221,
            "unit": "ns/op",
            "extra": "69327 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1440,
            "unit": "B/op",
            "extra": "69327 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "69327 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 2657,
            "unit": "ns/op\t    3032 B/op\t      34 allocs/op",
            "extra": "415672 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 2657,
            "unit": "ns/op",
            "extra": "415672 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 3032,
            "unit": "B/op",
            "extra": "415672 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "415672 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 1901,
            "unit": "ns/op\t    1104 B/op\t      17 allocs/op",
            "extra": "584298 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 1901,
            "unit": "ns/op",
            "extra": "584298 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1104,
            "unit": "B/op",
            "extra": "584298 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "584298 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 4656,
            "unit": "ns/op\t    4064 B/op\t      57 allocs/op",
            "extra": "248102 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 4656,
            "unit": "ns/op",
            "extra": "248102 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 4064,
            "unit": "B/op",
            "extra": "248102 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "248102 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 18315,
            "unit": "ns/op\t    1952 B/op\t      34 allocs/op",
            "extra": "64980 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 18315,
            "unit": "ns/op",
            "extra": "64980 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1952,
            "unit": "B/op",
            "extra": "64980 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 34,
            "unit": "allocs/op",
            "extra": "64980 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 35706,
            "unit": "ns/op\t    6551 B/op\t      67 allocs/op",
            "extra": "33691 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 35706,
            "unit": "ns/op",
            "extra": "33691 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 6551,
            "unit": "B/op",
            "extra": "33691 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 67,
            "unit": "allocs/op",
            "extra": "33691 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 78756,
            "unit": "ns/op\t    1232 B/op\t      20 allocs/op",
            "extra": "15259 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 78756,
            "unit": "ns/op",
            "extra": "15259 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "15259 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "15259 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 78531,
            "unit": "ns/op\t    1240 B/op\t      21 allocs/op",
            "extra": "15246 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 78531,
            "unit": "ns/op",
            "extra": "15246 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1240,
            "unit": "B/op",
            "extra": "15246 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "15246 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 36044,
            "unit": "ns/op\t    7000 B/op\t      75 allocs/op",
            "extra": "33274 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 36044,
            "unit": "ns/op",
            "extra": "33274 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 7000,
            "unit": "B/op",
            "extra": "33274 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 75,
            "unit": "allocs/op",
            "extra": "33274 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 78143,
            "unit": "ns/op\t     792 B/op\t      13 allocs/op",
            "extra": "15352 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 78143,
            "unit": "ns/op",
            "extra": "15352 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 792,
            "unit": "B/op",
            "extra": "15352 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "15352 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256)",
            "value": 74145,
            "unit": "ns/op\t    1232 B/op\t      18 allocs/op",
            "extra": "16292 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - ns/op",
            "value": 74145,
            "unit": "ns/op",
            "extra": "16292 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - B/op",
            "value": 1232,
            "unit": "B/op",
            "extra": "16292 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p256) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "16292 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 128194,
            "unit": "ns/op\t    1200 B/op\t      21 allocs/op",
            "extra": "8680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 128194,
            "unit": "ns/op",
            "extra": "8680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1200,
            "unit": "B/op",
            "extra": "8680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "8680 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 867.8,
            "unit": "ns/op\t     344 B/op\t       6 allocs/op",
            "extra": "1373704 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 867.8,
            "unit": "ns/op",
            "extra": "1373704 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 344,
            "unit": "B/op",
            "extra": "1373704 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1373704 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 37795,
            "unit": "ns/op\t     544 B/op\t      11 allocs/op",
            "extra": "31668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 37795,
            "unit": "ns/op",
            "extra": "31668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 544,
            "unit": "B/op",
            "extra": "31668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "31668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 56.87,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "20197588 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 56.87,
            "unit": "ns/op",
            "extra": "20197588 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "20197588 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "20197588 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 126529,
            "unit": "ns/op\t     672 B/op\t      13 allocs/op",
            "extra": "9370 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 126529,
            "unit": "ns/op",
            "extra": "9370 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 672,
            "unit": "B/op",
            "extra": "9370 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "9370 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2421,
            "unit": "ns/op\t    1192 B/op\t      28 allocs/op",
            "extra": "463528 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2421,
            "unit": "ns/op",
            "extra": "463528 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1192,
            "unit": "B/op",
            "extra": "463528 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "463528 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 1701,
            "unit": "ns/op\t     776 B/op\t      15 allocs/op",
            "extra": "642685 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 1701,
            "unit": "ns/op",
            "extra": "642685 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "642685 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "642685 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 4622,
            "unit": "ns/op\t    2240 B/op\t      51 allocs/op",
            "extra": "259510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 4622,
            "unit": "ns/op",
            "extra": "259510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2240,
            "unit": "B/op",
            "extra": "259510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "259510 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 130033,
            "unit": "ns/op\t    1728 B/op\t      35 allocs/op",
            "extra": "9121 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 130033,
            "unit": "ns/op",
            "extra": "9121 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "9121 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "9121 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 3426,
            "unit": "ns/op\t    3192 B/op\t      37 allocs/op",
            "extra": "345115 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 3426,
            "unit": "ns/op",
            "extra": "345115 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 3192,
            "unit": "B/op",
            "extra": "345115 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 37,
            "unit": "allocs/op",
            "extra": "345115 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 2668,
            "unit": "ns/op\t    1240 B/op\t      20 allocs/op",
            "extra": "439359 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 2668,
            "unit": "ns/op",
            "extra": "439359 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1240,
            "unit": "B/op",
            "extra": "439359 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "439359 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 5842,
            "unit": "ns/op\t    4864 B/op\t      61 allocs/op",
            "extra": "202677 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 5842,
            "unit": "ns/op",
            "extra": "202677 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 4864,
            "unit": "B/op",
            "extra": "202677 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "202677 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 131740,
            "unit": "ns/op\t    2352 B/op\t      40 allocs/op",
            "extra": "9103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 131740,
            "unit": "ns/op",
            "extra": "9103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 2352,
            "unit": "B/op",
            "extra": "9103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "9103 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 204291,
            "unit": "ns/op\t    6896 B/op\t      69 allocs/op",
            "extra": "5833 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 204291,
            "unit": "ns/op",
            "extra": "5833 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 6896,
            "unit": "B/op",
            "extra": "5833 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 69,
            "unit": "allocs/op",
            "extra": "5833 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 607008,
            "unit": "ns/op\t    1656 B/op\t      28 allocs/op",
            "extra": "1971 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 607008,
            "unit": "ns/op",
            "extra": "1971 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1656,
            "unit": "B/op",
            "extra": "1971 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "1971 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 609992,
            "unit": "ns/op\t    1664 B/op\t      29 allocs/op",
            "extra": "1965 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 609992,
            "unit": "ns/op",
            "extra": "1965 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1664,
            "unit": "B/op",
            "extra": "1965 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "1965 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 206113,
            "unit": "ns/op\t    7392 B/op\t      77 allocs/op",
            "extra": "5440 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 206113,
            "unit": "ns/op",
            "extra": "5440 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 7392,
            "unit": "B/op",
            "extra": "5440 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 77,
            "unit": "allocs/op",
            "extra": "5440 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 609996,
            "unit": "ns/op\t    1168 B/op\t      21 allocs/op",
            "extra": "1950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 609996,
            "unit": "ns/op",
            "extra": "1950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1168,
            "unit": "B/op",
            "extra": "1950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "1950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384)",
            "value": 563917,
            "unit": "ns/op\t    1728 B/op\t      30 allocs/op",
            "extra": "2125 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - ns/op",
            "value": 563917,
            "unit": "ns/op",
            "extra": "2125 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - B/op",
            "value": 1728,
            "unit": "B/op",
            "extra": "2125 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p384) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "2125 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 328442,
            "unit": "ns/op\t    1600 B/op\t      22 allocs/op",
            "extra": "3630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 328442,
            "unit": "ns/op",
            "extra": "3630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1600,
            "unit": "B/op",
            "extra": "3630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 22,
            "unit": "allocs/op",
            "extra": "3630 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1417,
            "unit": "ns/op\t     488 B/op\t       6 allocs/op",
            "extra": "774741 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1417,
            "unit": "ns/op",
            "extra": "774741 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 488,
            "unit": "B/op",
            "extra": "774741 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "774741 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 94571,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "12694 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 94571,
            "unit": "ns/op",
            "extra": "12694 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "12694 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "12694 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 95.48,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "12393790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 95.48,
            "unit": "ns/op",
            "extra": "12393790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "12393790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "12393790 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 331901,
            "unit": "ns/op\t     896 B/op\t      13 allocs/op",
            "extra": "3618 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 331901,
            "unit": "ns/op",
            "extra": "3618 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "3618 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "3618 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3212,
            "unit": "ns/op\t    1352 B/op\t      28 allocs/op",
            "extra": "359913 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3212,
            "unit": "ns/op",
            "extra": "359913 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1352,
            "unit": "B/op",
            "extra": "359913 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "359913 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 2450,
            "unit": "ns/op\t     936 B/op\t      15 allocs/op",
            "extra": "473872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 2450,
            "unit": "ns/op",
            "extra": "473872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 936,
            "unit": "B/op",
            "extra": "473872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 15,
            "unit": "allocs/op",
            "extra": "473872 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 5492,
            "unit": "ns/op\t    2528 B/op\t      51 allocs/op",
            "extra": "212781 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 5492,
            "unit": "ns/op",
            "extra": "212781 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2528,
            "unit": "B/op",
            "extra": "212781 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 51,
            "unit": "allocs/op",
            "extra": "212781 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 331910,
            "unit": "ns/op\t    2208 B/op\t      35 allocs/op",
            "extra": "3598 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 331910,
            "unit": "ns/op",
            "extra": "3598 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2208,
            "unit": "B/op",
            "extra": "3598 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "3598 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 4700,
            "unit": "ns/op\t    3928 B/op\t      38 allocs/op",
            "extra": "254896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 4700,
            "unit": "ns/op",
            "extra": "254896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 3928,
            "unit": "B/op",
            "extra": "254896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 38,
            "unit": "allocs/op",
            "extra": "254896 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 3713,
            "unit": "ns/op\t    1496 B/op\t      20 allocs/op",
            "extra": "304634 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 3713,
            "unit": "ns/op",
            "extra": "304634 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1496,
            "unit": "B/op",
            "extra": "304634 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 20,
            "unit": "allocs/op",
            "extra": "304634 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 7400,
            "unit": "ns/op\t    5216 B/op\t      61 allocs/op",
            "extra": "171643 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 7400,
            "unit": "ns/op",
            "extra": "171643 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 5216,
            "unit": "B/op",
            "extra": "171643 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 61,
            "unit": "allocs/op",
            "extra": "171643 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 335366,
            "unit": "ns/op\t    2960 B/op\t      40 allocs/op",
            "extra": "3360 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 335366,
            "unit": "ns/op",
            "extra": "3360 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2960,
            "unit": "B/op",
            "extra": "3360 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 40,
            "unit": "allocs/op",
            "extra": "3360 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 497276,
            "unit": "ns/op\t    7680 B/op\t      70 allocs/op",
            "extra": "2406 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 497276,
            "unit": "ns/op",
            "extra": "2406 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 7680,
            "unit": "B/op",
            "extra": "2406 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 70,
            "unit": "allocs/op",
            "extra": "2406 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1613522,
            "unit": "ns/op\t    2136 B/op\t      28 allocs/op",
            "extra": "740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1613522,
            "unit": "ns/op",
            "extra": "740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2136,
            "unit": "B/op",
            "extra": "740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 28,
            "unit": "allocs/op",
            "extra": "740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1608303,
            "unit": "ns/op\t    2144 B/op\t      29 allocs/op",
            "extra": "740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1608303,
            "unit": "ns/op",
            "extra": "740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2144,
            "unit": "B/op",
            "extra": "740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "740 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 499869,
            "unit": "ns/op\t    8240 B/op\t      78 allocs/op",
            "extra": "2392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 499869,
            "unit": "ns/op",
            "extra": "2392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 8240,
            "unit": "B/op",
            "extra": "2392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 78,
            "unit": "allocs/op",
            "extra": "2392 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1610301,
            "unit": "ns/op\t    1600 B/op\t      21 allocs/op",
            "extra": "742 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1610301,
            "unit": "ns/op",
            "extra": "742 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 1600,
            "unit": "B/op",
            "extra": "742 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 21,
            "unit": "allocs/op",
            "extra": "742 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521)",
            "value": 1505102,
            "unit": "ns/op\t    2368 B/op\t      30 allocs/op",
            "extra": "796 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - ns/op",
            "value": 1505102,
            "unit": "ns/op",
            "extra": "796 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - B/op",
            "value": 2368,
            "unit": "B/op",
            "extra": "796 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/p521) - allocs/op",
            "value": 30,
            "unit": "allocs/op",
            "extra": "796 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 54563063,
            "unit": "ns/op\t  607001 B/op\t    5634 allocs/op",
            "extra": "28 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 54563063,
            "unit": "ns/op",
            "extra": "28 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 607001,
            "unit": "B/op",
            "extra": "28 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 5634,
            "unit": "allocs/op",
            "extra": "28 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2460,
            "unit": "ns/op\t    1896 B/op\t      33 allocs/op",
            "extra": "470148 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2460,
            "unit": "ns/op",
            "extra": "470148 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1896,
            "unit": "B/op",
            "extra": "470148 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "470148 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 965.5,
            "unit": "ns/op\t     640 B/op\t       7 allocs/op",
            "extra": "1244281 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 965.5,
            "unit": "ns/op",
            "extra": "1244281 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 640,
            "unit": "B/op",
            "extra": "1244281 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1244281 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 15327,
            "unit": "ns/op\t   12704 B/op\t     107 allocs/op",
            "extra": "75668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 15327,
            "unit": "ns/op",
            "extra": "75668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 12704,
            "unit": "B/op",
            "extra": "75668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 107,
            "unit": "allocs/op",
            "extra": "75668 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 143372,
            "unit": "ns/op\t   15504 B/op\t     105 allocs/op",
            "extra": "8290 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 143372,
            "unit": "ns/op",
            "extra": "8290 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 15504,
            "unit": "B/op",
            "extra": "8290 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 105,
            "unit": "allocs/op",
            "extra": "8290 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3886,
            "unit": "ns/op\t    4664 B/op\t      43 allocs/op",
            "extra": "298030 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3886,
            "unit": "ns/op",
            "extra": "298030 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 4664,
            "unit": "B/op",
            "extra": "298030 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 43,
            "unit": "allocs/op",
            "extra": "298030 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2763,
            "unit": "ns/op\t    1552 B/op\t      12 allocs/op",
            "extra": "421197 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2763,
            "unit": "ns/op",
            "extra": "421197 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1552,
            "unit": "B/op",
            "extra": "421197 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "421197 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 19306,
            "unit": "ns/op\t   19928 B/op\t     121 allocs/op",
            "extra": "61486 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 19306,
            "unit": "ns/op",
            "extra": "61486 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 19928,
            "unit": "B/op",
            "extra": "61486 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 121,
            "unit": "allocs/op",
            "extra": "61486 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 148702,
            "unit": "ns/op\t   18512 B/op\t     108 allocs/op",
            "extra": "7942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 148702,
            "unit": "ns/op",
            "extra": "7942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 18512,
            "unit": "B/op",
            "extra": "7942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 108,
            "unit": "allocs/op",
            "extra": "7942 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 872923,
            "unit": "ns/op\t     760 B/op\t       6 allocs/op",
            "extra": "1378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 872923,
            "unit": "ns/op",
            "extra": "1378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 760,
            "unit": "B/op",
            "extra": "1378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1378 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 30371,
            "unit": "ns/op\t    1624 B/op\t      13 allocs/op",
            "extra": "39312 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 30371,
            "unit": "ns/op",
            "extra": "39312 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1624,
            "unit": "B/op",
            "extra": "39312 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite2048/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "39312 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 279423602,
            "unit": "ns/op\t 1800876 B/op\t   11500 allocs/op",
            "extra": "4 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 279423602,
            "unit": "ns/op",
            "extra": "4 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1800876,
            "unit": "B/op",
            "extra": "4 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 11500,
            "unit": "allocs/op",
            "extra": "4 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2682,
            "unit": "ns/op\t    2280 B/op\t      33 allocs/op",
            "extra": "430891 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2682,
            "unit": "ns/op",
            "extra": "430891 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2280,
            "unit": "B/op",
            "extra": "430891 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "430891 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1004,
            "unit": "ns/op\t     768 B/op\t       7 allocs/op",
            "extra": "1201353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1004,
            "unit": "ns/op",
            "extra": "1201353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 768,
            "unit": "B/op",
            "extra": "1201353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1201353 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 20613,
            "unit": "ns/op\t   19224 B/op\t     112 allocs/op",
            "extra": "58012 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 20613,
            "unit": "ns/op",
            "extra": "58012 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 19224,
            "unit": "B/op",
            "extra": "58012 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 112,
            "unit": "allocs/op",
            "extra": "58012 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 313628,
            "unit": "ns/op\t   44640 B/op\t     156 allocs/op",
            "extra": "3735 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 313628,
            "unit": "ns/op",
            "extra": "3735 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44640,
            "unit": "B/op",
            "extra": "3735 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 156,
            "unit": "allocs/op",
            "extra": "3735 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4548,
            "unit": "ns/op\t    6232 B/op\t      44 allocs/op",
            "extra": "256946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4548,
            "unit": "ns/op",
            "extra": "256946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6232,
            "unit": "B/op",
            "extra": "256946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "256946 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 3411,
            "unit": "ns/op\t    1968 B/op\t      12 allocs/op",
            "extra": "337898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 3411,
            "unit": "ns/op",
            "extra": "337898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 1968,
            "unit": "B/op",
            "extra": "337898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "337898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 26239,
            "unit": "ns/op\t   31384 B/op\t     125 allocs/op",
            "extra": "45724 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 26239,
            "unit": "ns/op",
            "extra": "45724 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 31384,
            "unit": "B/op",
            "extra": "45724 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 125,
            "unit": "allocs/op",
            "extra": "45724 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 323139,
            "unit": "ns/op\t   49488 B/op\t     161 allocs/op",
            "extra": "3642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 323139,
            "unit": "ns/op",
            "extra": "3642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 49488,
            "unit": "B/op",
            "extra": "3642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 161,
            "unit": "allocs/op",
            "extra": "3642 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2704930,
            "unit": "ns/op\t   28776 B/op\t      57 allocs/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2704930,
            "unit": "ns/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 28776,
            "unit": "B/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 136597,
            "unit": "ns/op\t   44360 B/op\t      97 allocs/op",
            "extra": "8145 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 136597,
            "unit": "ns/op",
            "extra": "8145 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 44360,
            "unit": "B/op",
            "extra": "8145 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite3072/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 97,
            "unit": "allocs/op",
            "extra": "8145 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 561724759,
            "unit": "ns/op\t 2290480 B/op\t   11197 allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 561724759,
            "unit": "ns/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2290480,
            "unit": "B/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 11197,
            "unit": "allocs/op",
            "extra": "2 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2e-7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2e-7,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Bytes (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 2861,
            "unit": "ns/op\t    2696 B/op\t      33 allocs/op",
            "extra": "406437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 2861,
            "unit": "ns/op",
            "extra": "406437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2696,
            "unit": "B/op",
            "extra": "406437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "406437 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 1043,
            "unit": "ns/op\t     896 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 1043,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 896,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 25243,
            "unit": "ns/op\t   25176 B/op\t     112 allocs/op",
            "extra": "47341 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 25243,
            "unit": "ns/op",
            "extra": "47341 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 25176,
            "unit": "B/op",
            "extra": "47341 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 112,
            "unit": "allocs/op",
            "extra": "47341 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 529079,
            "unit": "ns/op\t   62672 B/op\t     164 allocs/op",
            "extra": "2230 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 529079,
            "unit": "ns/op",
            "extra": "2230 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62672,
            "unit": "B/op",
            "extra": "2230 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 164,
            "unit": "allocs/op",
            "extra": "2230 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4980,
            "unit": "ns/op\t    6904 B/op\t      44 allocs/op",
            "extra": "240604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4980,
            "unit": "ns/op",
            "extra": "240604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 6904,
            "unit": "B/op",
            "extra": "240604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 44,
            "unit": "allocs/op",
            "extra": "240604 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 4035,
            "unit": "ns/op\t    2480 B/op\t      12 allocs/op",
            "extra": "298752 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 4035,
            "unit": "ns/op",
            "extra": "298752 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 2480,
            "unit": "B/op",
            "extra": "298752 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "298752 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 32264,
            "unit": "ns/op\t   38160 B/op\t     127 allocs/op",
            "extra": "37448 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 32264,
            "unit": "ns/op",
            "extra": "37448 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38160,
            "unit": "B/op",
            "extra": "37448 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 127,
            "unit": "allocs/op",
            "extra": "37448 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 546070,
            "unit": "ns/op\t   68928 B/op\t     169 allocs/op",
            "extra": "2190 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 546070,
            "unit": "ns/op",
            "extra": "2190 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 68928,
            "unit": "B/op",
            "extra": "2190 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 169,
            "unit": "allocs/op",
            "extra": "2190 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 6006707,
            "unit": "ns/op\t   38264 B/op\t      57 allocs/op",
            "extra": "199 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 6006707,
            "unit": "ns/op",
            "extra": "199 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 38264,
            "unit": "B/op",
            "extra": "199 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 57,
            "unit": "allocs/op",
            "extra": "199 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa)",
            "value": 233377,
            "unit": "ns/op\t   62936 B/op\t     105 allocs/op",
            "extra": "4995 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - ns/op",
            "value": 233377,
            "unit": "ns/op",
            "extra": "4995 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - B/op",
            "value": 62936,
            "unit": "B/op",
            "extra": "4995 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite4096/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/rsa) - allocs/op",
            "value": 105,
            "unit": "allocs/op",
            "extra": "4995 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 39017,
            "unit": "ns/op\t     160 B/op\t       5 allocs/op",
            "extra": "30697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 39017,
            "unit": "ns/op",
            "extra": "30697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 160,
            "unit": "B/op",
            "extra": "30697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "30697 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 30.27,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "37753165 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 30.27,
            "unit": "ns/op",
            "extra": "37753165 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "37753165 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "37753165 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 14323,
            "unit": "ns/op\t      88 B/op\t       2 allocs/op",
            "extra": "83241 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 14323,
            "unit": "ns/op",
            "extra": "83241 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 88,
            "unit": "B/op",
            "extra": "83241 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "83241 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 22.49,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "45981423 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 22.49,
            "unit": "ns/op",
            "extra": "45981423 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "45981423 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "45981423 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 35.24,
            "unit": "ns/op\t      40 B/op\t       2 allocs/op",
            "extra": "34228022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 35.24,
            "unit": "ns/op",
            "extra": "34228022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 40,
            "unit": "B/op",
            "extra": "34228022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 2,
            "unit": "allocs/op",
            "extra": "34228022 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1604,
            "unit": "ns/op\t     912 B/op\t      23 allocs/op",
            "extra": "729950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1604,
            "unit": "ns/op",
            "extra": "729950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 912,
            "unit": "B/op",
            "extra": "729950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 23,
            "unit": "allocs/op",
            "extra": "729950 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 975.2,
            "unit": "ns/op\t     352 B/op\t       6 allocs/op",
            "extra": "1225736 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 975.2,
            "unit": "ns/op",
            "extra": "1225736 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "1225736 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1225736 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 42458,
            "unit": "ns/op\t    1944 B/op\t      47 allocs/op",
            "extra": "28167 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 42458,
            "unit": "ns/op",
            "extra": "28167 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1944,
            "unit": "B/op",
            "extra": "28167 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 47,
            "unit": "allocs/op",
            "extra": "28167 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1612,
            "unit": "ns/op\t     576 B/op\t      13 allocs/op",
            "extra": "690525 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1612,
            "unit": "ns/op",
            "extra": "690525 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 576,
            "unit": "B/op",
            "extra": "690525 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 13,
            "unit": "allocs/op",
            "extra": "690525 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 2471,
            "unit": "ns/op\t    2864 B/op\t      32 allocs/op",
            "extra": "470596 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 2471,
            "unit": "ns/op",
            "extra": "470596 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 2864,
            "unit": "B/op",
            "extra": "470596 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "470596 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 1752,
            "unit": "ns/op\t     736 B/op\t      11 allocs/op",
            "extra": "623692 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 1752,
            "unit": "ns/op",
            "extra": "623692 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 736,
            "unit": "B/op",
            "extra": "623692 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "623692 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 43615,
            "unit": "ns/op\t    3976 B/op\t      56 allocs/op",
            "extra": "27462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 43615,
            "unit": "ns/op",
            "extra": "27462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 3976,
            "unit": "B/op",
            "extra": "27462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 56,
            "unit": "allocs/op",
            "extra": "27462 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 2739,
            "unit": "ns/op\t    1072 B/op\t      18 allocs/op",
            "extra": "429438 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 2739,
            "unit": "ns/op",
            "extra": "429438 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1072,
            "unit": "B/op",
            "extra": "429438 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 18,
            "unit": "allocs/op",
            "extra": "429438 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 44050,
            "unit": "ns/op\t    1824 B/op\t      33 allocs/op",
            "extra": "27212 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 44050,
            "unit": "ns/op",
            "extra": "27212 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1824,
            "unit": "B/op",
            "extra": "27212 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "27212 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 158080,
            "unit": "ns/op\t     816 B/op\t      16 allocs/op",
            "extra": "7620 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 158080,
            "unit": "ns/op",
            "extra": "7620 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 816,
            "unit": "B/op",
            "extra": "7620 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_Bytes_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 16,
            "unit": "allocs/op",
            "extra": "7620 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 155144,
            "unit": "ns/op\t     824 B/op\t      17 allocs/op",
            "extra": "7594 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 155144,
            "unit": "ns/op",
            "extra": "7594 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 824,
            "unit": "B/op",
            "extra": "7594 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_varsig_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "7594 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 43927,
            "unit": "ns/op\t    1840 B/op\t      33 allocs/op",
            "extra": "27240 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 43927,
            "unit": "ns/op",
            "extra": "27240 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 1840,
            "unit": "B/op",
            "extra": "27240 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Sign_to_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "27240 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 150753,
            "unit": "ns/op\t     880 B/op\t      17 allocs/op",
            "extra": "7898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 150753,
            "unit": "ns/op",
            "extra": "7898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 880,
            "unit": "B/op",
            "extra": "7898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Signatures/Verify_from_ASN.1_signature (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "7898 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1)",
            "value": 141761,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "8228 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - ns/op",
            "value": 141761,
            "unit": "ns/op",
            "extra": "8228 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "8228 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/secp256k1) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8228 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 42730,
            "unit": "ns/op\t     240 B/op\t       7 allocs/op",
            "extra": "28162 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 42730,
            "unit": "ns/op",
            "extra": "28162 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 240,
            "unit": "B/op",
            "extra": "28162 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/GenerateKeyPair (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "28162 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 43.44,
            "unit": "ns/op\t     144 B/op\t       1 allocs/op",
            "extra": "25271184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 43.44,
            "unit": "ns/op",
            "extra": "25271184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 144,
            "unit": "B/op",
            "extra": "25271184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "25271184 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 56.23,
            "unit": "ns/op\t     104 B/op\t       3 allocs/op",
            "extra": "20652964 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 56.23,
            "unit": "ns/op",
            "extra": "20652964 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 104,
            "unit": "B/op",
            "extra": "20652964 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PubFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 3,
            "unit": "allocs/op",
            "extra": "20652964 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 25.74,
            "unit": "ns/op\t      80 B/op\t       1 allocs/op",
            "extra": "45413064 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 25.74,
            "unit": "ns/op",
            "extra": "45413064 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 80,
            "unit": "B/op",
            "extra": "45413064 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivToBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "45413064 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 42627,
            "unit": "ns/op\t     200 B/op\t       5 allocs/op",
            "extra": "28256 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 42627,
            "unit": "ns/op",
            "extra": "28256 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 200,
            "unit": "B/op",
            "extra": "28256 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Bytes/PrivFromBytes (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 5,
            "unit": "allocs/op",
            "extra": "28256 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1212,
            "unit": "ns/op\t     776 B/op\t      17 allocs/op",
            "extra": "894187 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1212,
            "unit": "ns/op",
            "extra": "894187 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 776,
            "unit": "B/op",
            "extra": "894187 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "894187 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 767.6,
            "unit": "ns/op\t     320 B/op\t       6 allocs/op",
            "extra": "1602812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 767.6,
            "unit": "ns/op",
            "extra": "1602812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 320,
            "unit": "B/op",
            "extra": "1602812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PubFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 6,
            "unit": "allocs/op",
            "extra": "1602812 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1600,
            "unit": "ns/op\t     960 B/op\t      24 allocs/op",
            "extra": "741243 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1600,
            "unit": "ns/op",
            "extra": "741243 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 960,
            "unit": "B/op",
            "extra": "741243 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivToDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 24,
            "unit": "allocs/op",
            "extra": "741243 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 43827,
            "unit": "ns/op\t     512 B/op\t      12 allocs/op",
            "extra": "27541 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 43827,
            "unit": "ns/op",
            "extra": "27541 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 512,
            "unit": "B/op",
            "extra": "27541 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/DER/PrivFromDER (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "27541 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1924,
            "unit": "ns/op\t    2424 B/op\t      25 allocs/op",
            "extra": "576795 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1924,
            "unit": "ns/op",
            "extra": "576795 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2424,
            "unit": "B/op",
            "extra": "576795 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 25,
            "unit": "allocs/op",
            "extra": "576795 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 1280,
            "unit": "ns/op\t     608 B/op\t      11 allocs/op",
            "extra": "870339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 1280,
            "unit": "ns/op",
            "extra": "870339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 608,
            "unit": "B/op",
            "extra": "870339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PubFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 11,
            "unit": "allocs/op",
            "extra": "870339 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 2256,
            "unit": "ns/op\t    2624 B/op\t      32 allocs/op",
            "extra": "500179 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 2256,
            "unit": "ns/op",
            "extra": "500179 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 2624,
            "unit": "B/op",
            "extra": "500179 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivToPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 32,
            "unit": "allocs/op",
            "extra": "500179 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 44244,
            "unit": "ns/op\t     800 B/op\t      17 allocs/op",
            "extra": "27156 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 44244,
            "unit": "ns/op",
            "extra": "27156 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 800,
            "unit": "B/op",
            "extra": "27156 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/PEM/PrivFromPEM (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 17,
            "unit": "allocs/op",
            "extra": "27156 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519)",
            "value": 42309,
            "unit": "ns/op\t      32 B/op\t       1 allocs/op",
            "extra": "28192 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - ns/op",
            "value": 42309,
            "unit": "ns/op",
            "extra": "28192 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - B/op",
            "value": 32,
            "unit": "B/op",
            "extra": "28192 times\n4 procs"
          },
          {
            "name": "BenchmarkSuite/Key_exchange/KeyExchange (github.com/ucan-wg/go-did-it/crypto/x25519) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "28192 times\n4 procs"
          }
        ]
      }
    ]
  }
}