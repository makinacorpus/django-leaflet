var assert = chai.assert;


describe('Test Leaflet Extras', function() {

    describe('L.Control.ResetView', function() {

        var map,
            control,
            button;

        before(function() {
            map = L.map('map').fitWorld();

            control = new L.Control.ResetView(L.latLngBounds([[1, 1], [3, 3]]));
            control.addTo(map);

            button = control._container.getElementsByTagName('a')[0];
        });

        after(function() {
            map.removeControl(control);
            map.remove();
        });

        it("should reset view on button click", function(done) {
            var callback = sinon.spy();
            map.on('viewreset', callback);
            happen.click(button);
            assert.isTrue(callback.called);
            done();
        });

    });


    describe('L.Map.DjangoMap', function() {

        it("should not fail with minimal options", function(done) {
            var map = new L.Map.DjangoMap('map', {djoptions: {layers: []}});
            map.remove();
            done();
        });

        it("should forward maxNativeZoom to single and multiple tile layers", function() {
            var spy = sinon.spy(L, 'tileLayer');
            try {
                var singleMap = new L.Map.DjangoMap('map', {
                    djoptions: {
                        layers: [['OSM', '//{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {}]],
                        maxzoom: 22,
                        maxnativezoom: 18
                    }
                });
                assert.equal(spy.lastCall.args[1].maxNativeZoom, 18);
                assert.equal(spy.lastCall.args[1].maxZoom, 22);
                singleMap.remove();

                spy.resetHistory();
                var multiMap = new L.Map.DjangoMap('map', {
                    djoptions: {
                        layers: [
                            ['Default', '//{s}.example.com/{z}/{x}/{y}.png', {}],
                            ['Custom', '//{s}.example.org/{z}/{x}/{y}.png', {maxNativeZoom: 16}]
                        ],
                        maxnativezoom: 18
                    }
                });
                assert.equal(spy.firstCall.args[1].maxNativeZoom, 18);
                assert.equal(spy.secondCall.args[1].maxNativeZoom, 16);
                multiMap.remove();
            } finally {
                spy.restore();
            }
        });

    });
});
